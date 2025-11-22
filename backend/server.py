from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import jwt
from passlib.context import CryptContext

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# JWT Configuration
SECRET_KEY = os.environ.get('JWT_SECRET_KEY', 'sugo-advertising-secret-key-2025')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 1440  # 24 hours

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

# Create the main app
app = FastAPI()
api_router = APIRouter(prefix="/api")

# Models
class QuoteRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    business_type: str
    service_needed: str
    budget: str
    city: str
    status: str = "new"  # new, contacted, closed
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class QuoteRequestCreate(BaseModel):
    name: str
    phone: str
    business_type: str
    service_needed: str
    budget: str
    city: str

class ContactForm(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactFormCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    message: str

class Service(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    icon: str
    image: Optional[str] = None
    order: int = 0

class ServiceCreate(BaseModel):
    title: str
    description: str
    icon: str
    image: Optional[str] = None
    order: int = 0

class PortfolioProject(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    category: str
    description: str
    images: List[str]
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class PortfolioProjectCreate(BaseModel):
    name: str
    category: str
    description: str
    images: List[str]

class AdminLogin(BaseModel):
    email: EmailStr
    password: str

class AdminUser(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    password_hash: str
    name: str = "Admin"

class Token(BaseModel):
    access_token: str
    token_type: str

class QuoteStatusUpdate(BaseModel):
    status: str

# Helper functions
def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        token = credentials.credentials
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise HTTPException(status_code=401, detail="Invalid authentication credentials")
        return email
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token has expired")
    except jwt.JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

# Public Routes
@api_router.get("/")
async def root():
    return {"message": "Sugo Advertising API"}

@api_router.post("/quotes", response_model=QuoteRequest)
async def create_quote(input: QuoteRequestCreate):
    quote_dict = input.model_dump()
    quote_obj = QuoteRequest(**quote_dict)
    doc = quote_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.quotes.insert_one(doc)
    return quote_obj

@api_router.post("/contact", response_model=ContactForm)
async def create_contact(input: ContactFormCreate):
    contact_dict = input.model_dump()
    contact_obj = ContactForm(**contact_dict)
    doc = contact_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.contacts.insert_one(doc)
    return contact_obj

@api_router.get("/services", response_model=List[Service])
async def get_services():
    services = await db.services.find({}, {"_id": 0}).sort("order", 1).to_list(100)
    return services

@api_router.get("/portfolio", response_model=List[PortfolioProject])
async def get_portfolio(category: Optional[str] = None):
    query = {"category": category} if category else {}
    projects = await db.portfolio.find(query, {"_id": 0}).sort("timestamp", -1).to_list(100)
    for project in projects:
        if isinstance(project.get('timestamp'), str):
            project['timestamp'] = datetime.fromisoformat(project['timestamp'])
    return projects

@api_router.get("/portfolio/categories")
async def get_categories():
    categories = await db.portfolio.distinct("category")
    return {"categories": categories}

# Admin Authentication
@api_router.post("/admin/login", response_model=Token)
async def admin_login(credentials: AdminLogin):
    admin = await db.admins.find_one({"email": credentials.email}, {"_id": 0})
    if not admin:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    if not pwd_context.verify(credentials.password, admin['password_hash']):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    access_token = create_access_token(data={"sub": credentials.email})
    return {"access_token": access_token, "token_type": "bearer"}

# Admin Protected Routes
@api_router.get("/admin/quotes", response_model=List[QuoteRequest])
async def admin_get_quotes(email: str = Depends(verify_token)):
    quotes = await db.quotes.find({}, {"_id": 0}).sort("timestamp", -1).to_list(1000)
    for quote in quotes:
        if isinstance(quote.get('timestamp'), str):
            quote['timestamp'] = datetime.fromisoformat(quote['timestamp'])
    return quotes

@api_router.patch("/admin/quotes/{quote_id}", response_model=QuoteRequest)
async def admin_update_quote_status(quote_id: str, status_update: QuoteStatusUpdate, email: str = Depends(verify_token)):
    quote = await db.quotes.find_one({"id": quote_id}, {"_id": 0})
    if not quote:
        raise HTTPException(status_code=404, detail="Quote not found")
    
    await db.quotes.update_one({"id": quote_id}, {"$set": {"status": status_update.status}})
    quote['status'] = status_update.status
    if isinstance(quote.get('timestamp'), str):
        quote['timestamp'] = datetime.fromisoformat(quote['timestamp'])
    return QuoteRequest(**quote)

@api_router.delete("/admin/quotes/{quote_id}")
async def admin_delete_quote(quote_id: str, email: str = Depends(verify_token)):
    result = await db.quotes.delete_one({"id": quote_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Quote not found")
    return {"message": "Quote deleted successfully"}

@api_router.get("/admin/contacts", response_model=List[ContactForm])
async def admin_get_contacts(email: str = Depends(verify_token)):
    contacts = await db.contacts.find({}, {"_id": 0}).sort("timestamp", -1).to_list(1000)
    for contact in contacts:
        if isinstance(contact.get('timestamp'), str):
            contact['timestamp'] = datetime.fromisoformat(contact['timestamp'])
    return contacts

@api_router.delete("/admin/contacts/{contact_id}")
async def admin_delete_contact(contact_id: str, email: str = Depends(verify_token)):
    result = await db.contacts.delete_one({"id": contact_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Contact not found")
    return {"message": "Contact deleted successfully"}

@api_router.post("/admin/services", response_model=Service)
async def admin_create_service(input: ServiceCreate, email: str = Depends(verify_token)):
    service_obj = Service(**input.model_dump())
    doc = service_obj.model_dump()
    await db.services.insert_one(doc)
    return service_obj

@api_router.put("/admin/services/{service_id}", response_model=Service)
async def admin_update_service(service_id: str, input: ServiceCreate, email: str = Depends(verify_token)):
    service = await db.services.find_one({"id": service_id}, {"_id": 0})
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    
    update_data = input.model_dump()
    await db.services.update_one({"id": service_id}, {"$set": update_data})
    service.update(update_data)
    return Service(**service)

@api_router.delete("/admin/services/{service_id}")
async def admin_delete_service(service_id: str, email: str = Depends(verify_token)):
    result = await db.services.delete_one({"id": service_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Service not found")
    return {"message": "Service deleted successfully"}

@api_router.post("/admin/portfolio", response_model=PortfolioProject)
async def admin_create_portfolio(input: PortfolioProjectCreate, email: str = Depends(verify_token)):
    project_obj = PortfolioProject(**input.model_dump())
    doc = project_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.portfolio.insert_one(doc)
    return project_obj

@api_router.put("/admin/portfolio/{project_id}", response_model=PortfolioProject)
async def admin_update_portfolio(project_id: str, input: PortfolioProjectCreate, email: str = Depends(verify_token)):
    project = await db.portfolio.find_one({"id": project_id}, {"_id": 0})
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    update_data = input.model_dump()
    await db.portfolio.update_one({"id": project_id}, {"$set": update_data})
    project.update(update_data)
    if isinstance(project.get('timestamp'), str):
        project['timestamp'] = datetime.fromisoformat(project['timestamp'])
    return PortfolioProject(**project)

@api_router.delete("/admin/portfolio/{project_id}")
async def admin_delete_portfolio(project_id: str, email: str = Depends(verify_token)):
    result = await db.portfolio.delete_one({"id": project_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    return {"message": "Project deleted successfully"}

@api_router.get("/admin/stats")
async def admin_get_stats(email: str = Depends(verify_token)):
    total_quotes = await db.quotes.count_documents({})
    total_contacts = await db.contacts.count_documents({})
    total_services = await db.services.count_documents({})
    total_projects = await db.portfolio.count_documents({})
    new_quotes = await db.quotes.count_documents({"status": "new"})
    
    return {
        "total_quotes": total_quotes,
        "total_contacts": total_contacts,
        "total_services": total_services,
        "total_projects": total_projects,
        "new_quotes": new_quotes
    }

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

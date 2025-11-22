#!/usr/bin/env python3
"""Seed script to populate MongoDB with initial data for Sugo Advertising"""

import asyncio
import sys
from pathlib import Path

# Add backend to path
sys.path.insert(0, str(Path(__file__).parent.parent / 'backend'))

from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext
import os
from dotenv import load_dotenv

# Load environment variables
ROOT_DIR = Path(__file__).parent.parent / 'backend'
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
db_name = os.environ['DB_NAME']

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

async def seed_database():
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]

    print("🌱 Starting database seeding...")

    # Clear existing data
    print("🗑️  Clearing existing data...")
    await db.admins.delete_many({})
    await db.services.delete_many({})
    await db.portfolio.delete_many({})
    await db.quotes.delete_many({})
    await db.contacts.delete_many({})

    # Seed Admin User
    print("👤 Creating admin user...")
    admin = {
        "id": "admin-001",
        "email": "admin@sugo.com",
        "password_hash": pwd_context.hash("admin123"),
        "name": "Admin User"
    }
    await db.admins.insert_one(admin)
    print("   ✓ Admin created: admin@sugo.com / admin123")

    # Seed Services
    print("📦 Creating services...")
    services = [
        {
            "id": "service-001",
            "title": "Hoardings & Billboards",
            "description": "High-impact outdoor advertising on premium locations. Maximize your brand visibility with strategically placed billboards across major highways and city centers.",
            "icon": "🪧",
            "image": "https://images.unsplash.com/photo-1551160993-de9605db9a9b?w=800&h=600&fit=crop",
            "order": 0
        },
        {
            "id": "service-002",
            "title": "Auto Rickshaw Advertising",
            "description": "Mobile advertising solution that reaches diverse audiences. Your brand travels through the heart of the city with our auto rickshaw advertising network.",
            "icon": "🛺",
            "image": "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=800&h=600&fit=crop",
            "order": 1
        },
        {
            "id": "service-003",
            "title": "Bus Branding",
            "description": "Large-format mobile advertising on public buses. Create massive brand awareness with full or partial bus wraps covering major routes.",
            "icon": "🚌",
            "image": "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&h=600&fit=crop",
            "order": 2
        },
        {
            "id": "service-004",
            "title": "Pamphlet Distribution",
            "description": "Direct marketing to your target audience. Effective door-to-door and hand-to-hand distribution in strategic locations.",
            "icon": "📄",
            "image": "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=600&fit=crop",
            "order": 3
        },
        {
            "id": "service-005",
            "title": "Roadshow & Van Campaigns",
            "description": "Mobile marketing campaigns with branded vehicles and promotional activities. Engage directly with your target audience in high-footfall areas.",
            "icon": "🚐",
            "image": "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&h=600&fit=crop",
            "order": 4
        },
        {
            "id": "service-006",
            "title": "Pole Kiosk Ads",
            "description": "Strategic pole advertising at eye-level throughout the city. Perfect for brand recall and local area marketing.",
            "icon": "🚏",
            "image": "https://images.unsplash.com/photo-1588421357574-87938a86fa28?w=800&h=600&fit=crop",
            "order": 5
        },
        {
            "id": "service-007",
            "title": "LED Screen Advertising",
            "description": "Dynamic digital advertising on large LED screens. Capture attention with vibrant, animated content in premium locations.",
            "icon": "📺",
            "image": "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=600&fit=crop",
            "order": 6
        },
        {
            "id": "service-008",
            "title": "Newspaper Ads",
            "description": "Print advertising in leading newspapers. Reach educated, decision-making audiences through trusted media channels.",
            "icon": "📰",
            "image": "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=600&fit=crop",
            "order": 7
        },
        {
            "id": "service-009",
            "title": "Shop Branding",
            "description": "Complete retail branding solutions including signage, displays, and promotional materials. Make your store stand out.",
            "icon": "🏪",
            "image": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
            "order": 8
        },
        {
            "id": "service-010",
            "title": "Corporate Marketing Solutions",
            "description": "Comprehensive B2B marketing services including events, exhibitions, and corporate branding. Professional solutions for enterprise clients.",
            "icon": "💼",
            "image": "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
            "order": 9
        }
    ]
    await db.services.insert_many(services)
    print(f"   ✓ Created {len(services)} services")

    # Seed Portfolio Projects
    print("🎨 Creating portfolio projects...")
    portfolio = [
        {
            "id": "project-001",
            "name": "TechStart Billboard Campaign",
            "category": "Hoardings",
            "description": "Major billboard campaign for TechStart across Mumbai's key locations including highway entrances and business districts.",
            "images": [
                "https://images.unsplash.com/photo-1551160993-de9605db9a9b?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?w=800&h=600&fit=crop"
            ],
            "timestamp": "2024-10-15T10:00:00Z"
        },
        {
            "id": "project-002",
            "name": "Fashion Hub Auto Campaign",
            "category": "Auto Ads",
            "description": "City-wide auto rickshaw branding campaign for Fashion Hub featuring attractive backlit panels.",
            "images": [
                "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1592853625597-7d17be820604?w=800&h=600&fit=crop"
            ],
            "timestamp": "2024-09-20T14:30:00Z"
        },
        {
            "id": "project-003",
            "name": "Food Express Bus Branding",
            "category": "Bus Branding",
            "description": "Full bus wrap advertising for Food Express covering 50+ buses on major city routes.",
            "images": [
                "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&h=600&fit=crop"
            ],
            "timestamp": "2024-08-10T09:15:00Z"
        },
        {
            "id": "project-004",
            "name": "Real Estate LED Campaign",
            "category": "LED Advertising",
            "description": "Dynamic LED screen advertising for luxury real estate projects at premium locations.",
            "images": [
                "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=600&fit=crop"
            ],
            "timestamp": "2024-11-05T16:45:00Z"
        },
        {
            "id": "project-005",
            "name": "Retail Store Opening Roadshow",
            "category": "Roadshow",
            "description": "Mobile marketing campaign for new retail store launch with branded vans and promotional activities.",
            "images": [
                "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
            ],
            "timestamp": "2024-07-22T11:20:00Z"
        },
        {
            "id": "project-006",
            "name": "Restaurant Chain Shop Branding",
            "category": "Shop Branding",
            "description": "Complete branding solution for 10 restaurant outlets including signage, menu boards, and interior graphics.",
            "images": [
                "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop"
            ],
            "timestamp": "2024-06-18T13:00:00Z"
        }
    ]
    await db.portfolio.insert_many(portfolio)
    print(f"   ✓ Created {len(portfolio)} portfolio projects")

    print("\n✅ Database seeding completed successfully!")
    print("\n📋 Summary:")
    print(f"   - Admin User: admin@sugo.com / admin123")
    print(f"   - Services: {len(services)}")
    print(f"   - Portfolio Projects: {len(portfolio)}")
    print("\n🚀 You can now start using the application!")

    client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())

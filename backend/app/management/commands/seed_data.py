from django.core.management.base import BaseCommand
from app.models import (
    BlogCategory, Blog, CaseStudy,
    Career, ContactInquiry, JobApplication
)
from django.contrib.auth import get_user_model
from django.core.files.base import ContentFile
import random

User = get_user_model()


class Command(BaseCommand):
    help = "Seed database with dummy data"

    def handle(self, *args, **kwargs):

        # -------------------
        # SUPERUSER
        # -------------------
        if not User.objects.filter(username="admin").exists():
            User.objects.create_superuser(
                username="admin",
                email="admin@test.com",
                password="admin123"
            )
            self.stdout.write(self.style.SUCCESS("✅ Superuser created"))

        # -------------------
        # BLOG CATEGORY
        # -------------------
        categories = []
        for i in range(5):
            cat, _ = BlogCategory.objects.get_or_create(name=f"Category {i+1}")
            categories.append(cat)

        # -------------------
        # BLOGS
        # -------------------
        for i in range(5):
            Blog.objects.create(
                category=random.choice(categories),
                title=f"Blog Title {i+1}",
                featured_image=ContentFile(b"dummy", name=f"blog{i}.jpg"),
                meta_description="Dummy description",
                keywords="tech, blog",
                body="This is dummy blog content",
                status="published"
            )

        # -------------------
        # CASE STUDIES
        # -------------------
        for i in range(5):
            CaseStudy.objects.create(
                company_name=f"Company {i+1}",
                title=f"Case Study {i+1}",
                image=ContentFile(b"dummy", name=f"case{i}.jpg"),
                tags="AI, Web, SaaS",
                pdf=ContentFile(b"dummy pdf", name=f"case{i}.pdf"),
                description="Dummy case study"
            )

        # -------------------
        # CAREERS
        # -------------------
        careers = []
        for i in range(5):
            job = Career.objects.create(
                title=f"Software Engineer {i+1}",
                location="Remote",
                tags="Python, Django, Vue",
                job_type="full_time",
                shift_timing="morning",
                experience="1-3 Years",
                job_description="Job description here",
                is_active=True
            )
            careers.append(job)

        # -------------------
        # CONTACT INQUIRY
        # -------------------
        for i in range(5):
            ContactInquiry.objects.create(
                service="software",
                budget="$5k-$10k",
                full_name=f"User {i+1}",
                email=f"user{i}@test.com",
                number="03001234567",
                heard_about="Google",
                project_details="Need a website"
            )

        # -------------------
        # JOB APPLICATION
        # -------------------
        for i in range(5):
            JobApplication.objects.create(
                career=random.choice(careers),
                name=f"Applicant {i+1}",
                email=f"applicant{i}@mail.com",
                phone="03001234567",
                position="Software Engineer",
                linkedin="https://linkedin.com",
                portfolio="https://portfolio.com",
                cover_letter="I am interested in this job.",
                resume=ContentFile(b"dummy cv", name=f"cv{i}.pdf")
            )

        self.stdout.write(self.style.SUCCESS("🚀 ALL DUMMY DATA CREATED SUCCESSFULLY"))
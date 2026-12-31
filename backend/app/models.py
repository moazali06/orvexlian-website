from django.db import models
from django.utils.text import slugify
from ckeditor.fields import RichTextField
from django.contrib.auth.models import AbstractUser
from django.utils.text import slugify
from cloudinary_storage.storage import RawMediaCloudinaryStorage
import cloudinary.uploader
from django.core.files.storage import Storage
from django.utils.deconstruct import deconstructible

@deconstructible
class CloudinaryRawPDFStorage(Storage):
    def _configure(self):
        cfg = getattr(settings, "CLOUDINARY_STORAGE", {})
        cloudinary.config(
            cloud_name=cfg.get("CLOUD_NAME") or None,
            api_key=cfg.get("API_KEY") or None,
            api_secret=cfg.get("API_SECRET") or None,
            secure=True,
        )

    def _save(self, name, content):
        self._configure()
        if hasattr(content, "seek"):
            content.seek(0)
        file_obj = getattr(content, "file", content)
        if hasattr(file_obj, "seek"):
            file_obj.seek(0)

        clean_name = name.replace("\\", "/").lstrip("/")
        public_id = clean_name.rsplit(".", 1)[0]

        res = cloudinary.uploader.upload(
            file_obj,
            public_id=public_id,
            resource_type="raw",
            type="upload",
            overwrite=True,
            use_filename=False,
            unique_filename=False,
        )
        return res["secure_url"]

    def delete(self, name):
        return None

    def url(self, name):
        if not name:
            return ""
        if str(name).startswith(("http://", "https://")):
            return str(name)
        return str(name)

    def exists(self, name):
        return False

    def size(self, name):
        return 0
class User(AbstractUser):
    email = models.EmailField(unique=True)

    def __str__(self):
        return self.username
    

# =========================
# OUR EXPERT MODEL
# =========================
class Expert(models.Model):
    name = models.CharField(max_length=255)
    job_title = models.CharField(max_length=255)
    image = models.ImageField(upload_to='experts/')
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.job_title}"


# =========================
# SERVICE MODEL
# =========================
class Service(models.Model):
    name = models.CharField(max_length=255)
    slug = models.SlugField(unique=True, blank=True)
    description = models.TextField()
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


# =========================
# BLOG CATEGORY MODEL
# Stores blog categories like:
# Web Development, SEO, AI, Cloud, etc.
# =========================
class BlogCategory(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(unique=True, blank=True)

    # Auto-generate slug from category name
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


# =========================
# BLOG MODEL
# Stores blog posts/articles
# Includes draft + publish workflow
# =========================
class Blog(models.Model):
    STATUS_CHOICES = [
        ('draft', 'Draft'),
        ('published', 'Published'),
        ('archived', 'Archived'),
    ]

    category = models.ForeignKey(BlogCategory,on_delete=models.CASCADE,related_name='blogs')
    title = models.CharField(max_length=255)
    slug = models.SlugField(unique=True, blank=True)
    featured_image = models.ImageField(upload_to='blogs/')
    meta_description = models.TextField()
    keywords = models.TextField(help_text="Comma separated keywords")
    body =  RichTextField()
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='draft'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    # Auto-generate slug from title
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title




class CaseStudy(models.Model):
    # Use constants for choices to avoid "magic strings" in your code
    STATUS_CHOICES = [('draft', 'Draft'), ('published', 'Published')]
    VISIBILITY_CHOICES = [('home', 'home'), ('case_study', 'case_study')]

    company_name = models.CharField(max_length=255)
    title = models.CharField(max_length=255)
    slug = models.SlugField(unique=True, blank=True)
    image = models.ImageField(upload_to='case_studies/')
    
    # Suggestion: Use a TextField or a specialized TaggableManager if you want 
    # more than just a simple string for tags.
    tags = models.CharField(max_length=255, help_text="Separate tags with commas")
    
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='draft')
    visibility = models.CharField(max_length=20, choices=VISIBILITY_CHOICES, default='case_study')
    
    pdf = models.FileField(
        upload_to="case_studies/pdfs/",
        storage=CloudinaryRawPDFStorage(),
        max_length=500,
        blank=True,
        null=True,
    )
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.company_name} - {self.title}"


# =========================
# CAREER MODEL
# Stores job openings / vacancies
# =========================
class Career(models.Model):
    SHIFT_CHOICES = [
        ('morning', 'Morning'),
        ('evening', 'Evening'),
        ('night', 'Night'),
        ('flexible', 'Flexible'),
    ]

    JOB_TYPE_CHOICES = [
        ('onsite', 'Onsite'),
        ('remote', 'Remote'),
        ('hybrid', 'Hybrid'),
        ('full_time', 'Full Time'),
        ('part_time', 'Part Time'),
        ('contract', 'Contract'),
        ('internship', 'Internship'),
    ]

    title = models.CharField(max_length=255)
    location = models.CharField(max_length=255)
    tags = models.CharField(max_length=255)
    job_type = models.CharField(max_length=20, choices=JOB_TYPE_CHOICES)
    shift_timing = models.CharField(max_length=20, choices=SHIFT_CHOICES)
    experience = models.CharField(max_length=100)
    job_description = RichTextField()
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


# =========================
# CONTACT INQUIRY MODEL
# Stores contact us form submissions
# =========================
class ContactInquiry(models.Model):
    service = models.ForeignKey('Service', on_delete=models.CASCADE, related_name='inquiries')
    budget = models.CharField(max_length=100)
    full_name = models.CharField(max_length=255)
    email = models.EmailField()
    number = models.CharField(max_length=20)
    heard_about = models.CharField(max_length=255)
    project_details = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.full_name



class JobApplication(models.Model):
    career = models.ForeignKey(
        Career,
        on_delete=models.CASCADE,
        related_name='applications'
    )

    name = models.CharField(max_length=255)
    email = models.EmailField()
    phone = models.CharField(max_length=20)  # ✅ renamed from number
    position = models.CharField(max_length=255)
    linkedin = models.URLField(blank=True, null=True)
    portfolio = models.URLField(blank=True, null=True)
    cover_letter = models.TextField(blank=True, null=True)  # ✅ added
    resume = models.FileField(
        upload_to='job_applications/resumes/',
        blank=True,
        null=True   # 🔥 IMPORTANT FIX
    )   
    applied_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.position}"

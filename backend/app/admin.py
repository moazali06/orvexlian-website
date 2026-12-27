from django.contrib import admin
from .models import *


# =========================
# Service ADMIN
# =========================
@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'is_active', 'created_at']
    list_filter = ['is_active']
    search_fields = ['name', 'description']
    prepopulated_fields = {'slug': ('name',)}
    readonly_fields = ['created_at']

# =========================
# BLOG CATEGORY ADMIN
# =========================
@admin.register(BlogCategory)
class BlogCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug')
    prepopulated_fields = {'slug': ('name',)}
    search_fields = ('name',)


# =========================
# BLOG ADMIN
# =========================
@admin.register(Blog)
class BlogAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'status', 'created_at')
    list_filter = ('status', 'category', 'created_at')
    search_fields = ('title', 'keywords')
    prepopulated_fields = {'slug': ('title',)}
    readonly_fields = ('created_at', 'updated_at')


# =========================
# CASE STUDY ADMIN
# =========================
@admin.register(CaseStudy)
class CaseStudyAdmin(admin.ModelAdmin):
    list_display = ('title', 'company_name', 'created_at')
    search_fields = ('title', 'company_name', 'tags')
    prepopulated_fields = {'slug': ('title',)}


# =========================
# CAREER ADMIN
# =========================
@admin.register(Career)
class CareerAdmin(admin.ModelAdmin):
    list_display = ('title', 'location', 'job_type', 'is_active', 'created_at')
    list_filter = ('job_type', 'shift_timing', 'is_active')
    search_fields = ('title', 'location', 'tags')


# =========================
# CONTACT INQUIRY ADMIN
# =========================
@admin.register(ContactInquiry)
class ContactInquiryAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'email', 'service', 'created_at')
    search_fields = ('full_name', 'email', 'service')


# =========================
# JOB APPLICATION ADMIN
# =========================
@admin.register(JobApplication)
class JobApplicationAdmin(admin.ModelAdmin):
    list_display = ('name', 'position', 'career', 'applied_at')
    search_fields = ('name', 'position')



@admin.register(Expert)
class ExpertAdmin(admin.ModelAdmin):
    list_display = ['name', 'job_title', 'is_active', 'created_at']
    list_filter = ['is_active']
    search_fields = ['name', 'job_title']
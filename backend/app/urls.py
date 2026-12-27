# your_app_name/urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import *

router = DefaultRouter()

router.register('experts', ExpertViewSet)
router.register('services', ServiceViewSet)
router.register('categories', BlogCategoryViewSet)
router.register('blogs', BlogViewSet)
router.register('case-studies', CaseStudyViewSet, basename='casestudy')
router.register('careers', CareerViewSet)
router.register('contacts', ContactInquiryViewSet)
router.register('applications', JobApplicationViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
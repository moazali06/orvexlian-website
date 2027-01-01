from rest_framework import serializers
from .models import *
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.conf import settings


def _build_raw_file_url(file_field, request=None):
    if not file_field:
        return None
    raw_val = str(file_field.name if hasattr(file_field, 'name') else file_field).strip()
    if not raw_val:
        return None
    if raw_val.startswith(('http://', 'https://')):
        return raw_val.replace('/image/upload/', '/raw/upload/', 1)

    cloud_name = (
        getattr(settings, 'CLOUDINARY_STORAGE', {}).get('CLOUD_NAME')
        or getattr(settings, 'CLOUDINARY_CLOUD_NAME', '')
    )
    clean_path = raw_val.lstrip('/')
    if cloud_name:
        return f'https://res.cloudinary.com/{cloud_name}/raw/upload/{clean_path}'

    url = file_field.url
    return request.build_absolute_uri(url) if request else url


class ExpertSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = Expert
        fields = '__all__'

    def get_image(self, obj):
        if not obj.image:
            return None
        url = obj.image.url
        if url.startswith('http://') or url.startswith('https://'):
            return url
        request = self.context.get('request')
        return request.build_absolute_uri(url) if request else url


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = '__all__'


class BlogCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogCategory
        fields = '__all__'


class BlogSerializer(serializers.ModelSerializer):
    class Meta:
        model = Blog
        fields = '__all__'


class CaseStudySerializer(serializers.ModelSerializer):
    pdf_url = serializers.SerializerMethodField()

    class Meta:
        model = CaseStudy
        fields = '__all__'

    def get_pdf_url(self, obj):
        return _build_raw_file_url(obj.pdf, self.context.get('request'))


class CareerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Career
        fields = '__all__'


class ContactInquirySerializer(serializers.ModelSerializer):
    service_name = serializers.CharField(source='service.name', read_only=True)

    class Meta:
        model = ContactInquiry
        fields = '__all__'


class JobApplicationSerializer(serializers.ModelSerializer):
    linkedin = serializers.URLField(required=False, allow_blank=True, allow_null=True)
    portfolio = serializers.URLField(required=False, allow_blank=True, allow_null=True)
    resume_url = serializers.SerializerMethodField()

    class Meta:
        model = JobApplication
        fields = '__all__'

    def get_resume_url(self, obj):
        return _build_raw_file_url(obj.resume, self.context.get('request'))

    def validate_linkedin(self, value):
        return value if value else None

    def validate_portfolio(self, value):
        return value if value else None


User = get_user_model()


# =========================
# SIGNUP SERIALIZER
# =========================
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])

    class Meta:
        model = User
        fields = ('username', 'email', 'password')

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user
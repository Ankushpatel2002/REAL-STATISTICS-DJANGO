from rest_framework.serializers import ModelSerializer
from .models import citymodel


class cityserializers(ModelSerializer):
    class Meta:
        model = citymodel
        fields = "__all__"

        
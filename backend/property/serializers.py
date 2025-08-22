from rest_framework.serializers import ModelSerializer
from .models import propertymodel
from city.serializers import cityserializers

class propertyserializers(ModelSerializer):

    class Meta:
        model = propertymodel
        fields = "__all__"


class PropertyDetailSerializer(ModelSerializer):
    propertycity = cityserializers(read_only=True)
    class Meta:
        model = propertymodel
        fields = '__all__'
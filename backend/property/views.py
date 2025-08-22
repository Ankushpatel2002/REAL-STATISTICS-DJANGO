from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .serializers import propertyserializers, PropertyDetailSerializer
from .models import propertymodel
from city.models import citymodel

@api_view(['GET'])
def propertylist(request):
    properties = propertymodel.objects.all()
    serializer = PropertyDetailSerializer(properties, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def propertydetail(request, id):
    property_obj = get_object_or_404(propertymodel, id=id)
    serializer = PropertyDetailSerializer(property_obj)
    return Response(serializer.data)

@api_view(['POST'])
def propertycreate(request):
    serializer = propertyserializers(data=request.data)
    if serializer.is_valid():
        property_instance = serializer.save()
        # Update total_properties
        city = property_instance.propertycity
        print(city)
        if city:
            city.total_properties += 1
            city.save(update_fields=['total_properties'])
        return Response({'message': 'Property created successfully', 'data': serializer.data}, status=201)
    return Response(serializer.errors, status=400)

@api_view(['PUT'])
def propertyupdate(request, id):
    property_instance = get_object_or_404(propertymodel, id=id)
    old_city = property_instance.propertycity

    serializer = propertyserializers(instance=property_instance, data=request.data)
    if serializer.is_valid():
        updated_instance = serializer.save()
        new_city = updated_instance.propertycity

        # Update counts if city changed
        if old_city != new_city:
            if old_city:
                old_city.total_properties = max(0, old_city.total_properties - 1)
                old_city.save(update_fields=['total_properties'])
            if new_city:
                new_city.total_properties += 1
                new_city.save(update_fields=['total_properties'])

        return Response({'message': 'Property updated successfully', 'data': serializer.data})
    return Response(serializer.errors, status=400)

@api_view(['DELETE'])
def propertydelete(request, id):
    property_instance = get_object_or_404(propertymodel, id=id)
    city = property_instance.propertycity
    if city:
        city.total_properties = max(0, city.total_properties - 1)
        city.save(update_fields=['total_properties'])

    property_instance.delete()
    return Response({'message': 'Property deleted successfully'})

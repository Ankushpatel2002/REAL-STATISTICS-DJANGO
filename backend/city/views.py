from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .serializers import cityserializers
from .models import citymodel

@api_view(['GET'])
def citylist(request):
    cities = citymodel.objects.all()
    serializer = cityserializers(cities, many=True)
    return Response(serializer.data)

@api_view(['POST'])
def citycreate(request):
    serializer = cityserializers(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({'message': 'City created successfully', 'data': serializer.data}, status=201)
    return Response(serializer.errors, status=400)

@api_view(['GET'])
def citydetail(request, id):
    city = get_object_or_404(citymodel, id=id)
    serializer = cityserializers(city)
    return Response(serializer.data)

@api_view(['PUT'])
def cityupdate(request, id):
    city = get_object_or_404(citymodel, id=id)
    serializer = cityserializers(instance=city, data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({'message': 'City updated successfully', 'data': serializer.data})
    return Response(serializer.errors, status=400)

@api_view(['DELETE'])
def citydelete(request, id):
    city = get_object_or_404(citymodel, id=id)
    city.delete()
    return Response({'message': 'City deleted successfully'})

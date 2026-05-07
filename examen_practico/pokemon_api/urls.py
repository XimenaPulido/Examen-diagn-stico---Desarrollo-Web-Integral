from rest_framework.routers import DefaultRouter
from .views import PokemonViewSet

router = DefaultRouter()
router.register(r'pokemones', PokemonViewSet)

urlpatterns = router.urls
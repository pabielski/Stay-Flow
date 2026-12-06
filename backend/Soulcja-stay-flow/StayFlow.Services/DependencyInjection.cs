using Microsoft.Extensions.DependencyInjection;
using StayFlow.Services.Features.Auth.Commands;
using StayFlow.Services.Features.Hotels.Commands;
using StayFlow.Services.Features.Hotels.Queries;
using StayFlow.Services.Features.Rooms.Commands;
using StayFlow.Services.Features.Rooms.Queries;
using StayFlow.Services.Features.RoomTypes.Commands;
using StayFlow.Services.Features.RoomTypes.Queries;
using StayFlow.Services.Features.Users.Commands;
using StayFlow.Services.Features.Users.Queries;

namespace StayFlow.Services;

public static class DependencyInjection
{
    public static IServiceCollection AddStayFlowServices(this IServiceCollection services)
    {
        // Logowanie
        services.AddScoped<LoginHandler>();

        // Hotele
        services.AddScoped<GetHotelsHandler>();
        services.AddScoped<GetHotelByIdHandler>();
        services.AddScoped<CreateHotelHandler>();
        services.AddScoped<UpdateHotelHandler>();
        services.AddScoped<DeactivateHotelHandler>();

        // Typy pokoi
        services.AddScoped<GetRoomTypesHandler>();
        services.AddScoped<CreateRoomTypeHandler>();
        services.AddScoped<UpdateRoomTypeHandler>();
        services.AddScoped<DeactivateRoomTypeHandler>();

        // Użytkownicy
        services.AddScoped<GetUsersHandler>();
        services.AddScoped<CreateUserHandler>();

        //Pokoje
        services.AddScoped<GetRoomsHandler>();
        services.AddScoped<CreateRoomHandler>();
        services.AddScoped<UpdateRoomHandler>();
        services.AddScoped<DeactivateRoomHandler>();

        return services;
    }
}
using Microsoft.Extensions.DependencyInjection;
using StayFlow.Services.Features.Auth.Commands;
using StayFlow.Services.Features.Hotels.Commands;
using StayFlow.Services.Features.Hotels.Queries;
using StayFlow.Services.Features.RoomTypes.Queries;
using StayFlow.Services.Features.Users.Commands;
using StayFlow.Services.Features.Users.Queries;

namespace StayFlow.Services;

public static class DependencyInjection
{
    public static IServiceCollection AddStayFlowServices(this IServiceCollection services)
    {
        // Hotele
        services.AddScoped<GetHotelsHandler>();
        services.AddScoped<GetHotelByIdHandler>();
        services.AddScoped<CreateHotelHandler>();
        services.AddScoped<UpdateHotelHandler>();
        services.AddScoped<DeactivateHotelHandler>();
        services.AddScoped<LoginHandler>();
        services.AddScoped<GetUsersHandler>();
        services.AddScoped<CreateUserHandler>();
        //RoomTypes
        services.AddScoped<GetRoomTypesHandler>();

        return services;
    }
}
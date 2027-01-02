using Microsoft.Extensions.DependencyInjection;
using StayFlow.Services.Features.Auth.Commands;
using StayFlow.Services.Features.Content.Commands;
using StayFlow.Services.Features.Content.Queries;
using StayFlow.Services.Features.GuestPortal.Commands;
using StayFlow.Services.Features.GuestPortal.Queries;
using StayFlow.Services.Features.Guests.Commands;
using StayFlow.Services.Features.Guests.Queries;
using StayFlow.Services.Features.Hotels.Commands;
using StayFlow.Services.Features.Hotels.Queries;
using StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Commands;
using StayFlow.Services.Features.Housekeeping.ChecklistTemplates.Queries;
using StayFlow.Services.Features.Housekeeping.Commands;
using StayFlow.Services.Features.Housekeeping.Queries;
using StayFlow.Services.Features.Rooms.Commands;
using StayFlow.Services.Features.Rooms.Queries;
using StayFlow.Services.Features.RoomTypes.Commands;
using StayFlow.Services.Features.RoomTypes.Queries;
using StayFlow.Services.Features.Stays.Commands;
using StayFlow.Services.Features.Stays.Queries;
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
        services.AddScoped<DeactivateUserHandler>();
        services.AddScoped<ActivateUserHandler>();
        services.AddScoped<UpdateUserHandler>();

        //Pokoje
        services.AddScoped<GetRoomsHandler>();
        services.AddScoped<CreateRoomHandler>();
        services.AddScoped<UpdateRoomHandler>();
        services.AddScoped<DeactivateRoomHandler>();

        // Guests
        services.AddScoped<CreateGuestHandler>();
        services.AddScoped<UpdateGuestHandler>();
        services.AddScoped<GetGuestsHandler>();
        services.AddScoped<DeleteGuestHandler>();
        //Stays
        services.AddScoped<CreateStayHandler>();
        services.AddScoped<CheckInStayHandler>();
        services.AddScoped<GetStayDetailsHandler>();
        services.AddScoped<CheckOutStayHandler>();
        services.AddScoped<CancelStayHandler>();
        services.AddScoped<GetStaysHandler>();
        services.AddScoped<UpdateStayHandler>();
        services.AddScoped<MarkStayAsPaidHandler>();

        // Housekeeping
        services.AddScoped<GetHousekeepingStaffHandler>();
        services.AddScoped<GetHousekeepingTasksHandler>();
        services.AddScoped<AssignHousekeepingTaskHandler>();
        services.AddScoped<GetMyHousekeepingTasksHandler>();
        services.AddScoped<GetHousekeepingTaskDetailsHandler>();
        services.AddScoped<StartHousekeepingTaskHandler>();
        services.AddScoped<SetChecklistItemHandler>();
        services.AddScoped<CompleteHousekeepingTaskHandler>();
        services.AddScoped<ApproveHousekeepingTaskHandler>();
        services.AddScoped<RequestReworkHousekeepingTaskHandler>();

        // Checklist templates
        services.AddScoped<GetChecklistTemplatesHandler>();
        services.AddScoped<GetChecklistTemplateHandler>();
        services.AddScoped<CreateChecklistTemplateHandler>();
        services.AddScoped<UpdateChecklistTemplateHandler>();
        services.AddScoped<ActivateChecklistTemplateHandler>();
        services.AddScoped<DeactivateChecklistTemplateHandler>();

        // Content pages
        services.AddScoped<GetContentPagesHandler>();
        services.AddScoped<GetContentPageVersionsHandler>();
        services.AddScoped<CreateContentPageVersionHandler>();
        services.AddScoped<PublishContentPageHandler>();

        //Guest Portal
        services.AddScoped<GetGuestPortalHandler>();
        services.AddScoped<SubmitOnlineCheckInHandler>();
        return services;
    }
}
using Microsoft.EntityFrameworkCore;
using Npgsql;
using StayFlow.Data;
using StayFlow.Services.Common.Authorization;
using StayFlow.Services.Common.Exceptions;

namespace StayFlow.Services.Features.Guests.Commands;

public class DeleteGuestHandler
{
    private readonly StayFlowDbContext _db;
    private readonly ICurrentUser _currentUser;

    public DeleteGuestHandler(StayFlowDbContext db, ICurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task HandleAsync(long id)
    {
        var guest = await _db.Guests.FirstOrDefaultAsync(g => g.Id == id);
        if (guest == null)
        {
            throw new NotFoundException("Gość nie istnieje.");
        }

        if (!_currentUser.CanAccessHotel(guest.HotelId))
        {
            throw new NotFoundException("Gość nie istnieje.");
        }

        _db.Guests.Remove(guest);

        try
        {
            await _db.SaveChangesAsync();
        }
        catch (DbUpdateException ex) when (ex.InnerException is PostgresException
        {
            SqlState: PostgresErrorCodes.ForeignKeyViolation
        })
        {
            throw new ConflictException(
                "Nie można usunąć gościa, który ma pobyty lub zgłoszenia. Jego dane są częścią historii hotelu.");
        }
    }
}
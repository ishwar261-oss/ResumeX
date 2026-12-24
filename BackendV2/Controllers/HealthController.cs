using BackendV2.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BackendV2.Controllers;

[ApiController]
[Route("api/health")]
public sealed class HealthController : ControllerBase
{
    private readonly ResumeXDbContext _dbContext;

    public HealthController(ResumeXDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    [HttpGet]
    public IActionResult GetHealth()
    {
        return Ok(new { status = "ok", service = "ResumeX API" });
    }

    [HttpGet("ready")]
    public async Task<IActionResult> GetReadiness(
        CancellationToken cancellationToken)
    {
        var canConnect = await _dbContext.Database.CanConnectAsync(
            cancellationToken);

        return canConnect
            ? Ok(new { status = "ready", database = "connected" })
            : StatusCode(
                StatusCodes.Status503ServiceUnavailable,
                new { status = "not ready", database = "unavailable" });
    }
}
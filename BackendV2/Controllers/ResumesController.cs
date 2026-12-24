using BackendV2.DTOs.Resumes;
using BackendV2.Services.Auth;
using BackendV2.Services.Resumes;
using Microsoft.AspNetCore.Mvc;
using BackendV2.DTOs.Auth;
namespace BackendV2.Controllers;

[ApiController]
[Route("api/resumes")]
public sealed class ResumesController : ControllerBase
{
    private readonly IAuthService _authService;
    private readonly IResumeService _resumeService;

    public ResumesController(
        IAuthService authService,
        IResumeService resumeService)
    {
        _authService = authService;
        _resumeService = resumeService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
    {
        var account = await GetCurrentAccountAsync(cancellationToken);
        if (account is null)
            return Unauthorized();

        var resumes = await _resumeService.GetAllAsync(
            account.Id,
            cancellationToken);

        return Ok(resumes);
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(
        Guid id,
        CancellationToken cancellationToken)
    {
        var account = await GetCurrentAccountAsync(cancellationToken);
        if (account is null)
            return Unauthorized();

        var resume = await _resumeService.GetByIdAsync(
            id,
            account.Id,
            cancellationToken);

        return resume is null ? NotFound() : Ok(resume);
    }

    [HttpPost]
    public async Task<IActionResult> Create(
        SaveResumeRequest request,
        CancellationToken cancellationToken)
    {
        var account = await GetCurrentAccountAsync(cancellationToken);
        if (account is null)
            return Unauthorized();

        var resume = await _resumeService.CreateAsync(
            request,
            account.Id,
            cancellationToken);

        return CreatedAtAction(nameof(GetById), new { id = resume.Id }, resume);
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(
        Guid id,
        SaveResumeRequest request,
        CancellationToken cancellationToken)
    {
        var account = await GetCurrentAccountAsync(cancellationToken);
        if (account is null)
            return Unauthorized();

        var resume = await _resumeService.UpdateAsync(
            id,
            request,
            account.Id,
            cancellationToken);

        return resume is null ? NotFound() : Ok(resume);
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(
        Guid id,
        CancellationToken cancellationToken)
    {
        var account = await GetCurrentAccountAsync(cancellationToken);
        if (account is null)
            return Unauthorized();

        var deleted = await _resumeService.DeleteAsync(
            id,
            account.Id,
            cancellationToken);

        return deleted ? NoContent() : NotFound();
    }

    private async Task<AuthResponse?> GetCurrentAccountAsync(
        CancellationToken cancellationToken)
    {
        var authorization = Request.Headers.Authorization.ToString();

        if (!authorization.StartsWith(
                "Bearer ",
                StringComparison.OrdinalIgnoreCase))
        {
            return null;
        }

        var token = authorization["Bearer ".Length..].Trim();

        return await _authService.GetCurrentAccountAsync(
            token,
            cancellationToken);
    }
}
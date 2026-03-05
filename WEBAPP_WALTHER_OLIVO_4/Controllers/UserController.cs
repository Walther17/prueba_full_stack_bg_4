using Microsoft.AspNetCore.Mvc;
using WEBAPP_WALTHER_OLIVO_4.Models;

namespace WEBAPP_WALTHER_OLIVO_4.Controllers
{
    public class UserController : Controller
    {

        public readonly HttpClient _client;
        public readonly string _urlApi;

        public UserController(HttpClient client, IConfiguration configuration)
        {
            _client = client;
            _urlApi = configuration["MyAppSettings:ApiUrl"];
        }
        public IActionResult Index()
        {
            return View();
        }

        [HttpGet("api/user")]
        public async Task<ActionResult<PagedResult<User>>> Get(int pageNumber = 1, int pageSize = 5
            //, string? search
            ) {
                
            HttpResponseMessage response = await _client.GetAsync(_urlApi);

            if (!response.IsSuccessStatusCode)
                return StatusCode((int)response.StatusCode);

            List<User> users = await response.Content.ReadFromJsonAsync<List<User>>();

            List<User> usersPaged = 
                users.Skip((pageNumber - 1 ) * pageSize)
                .Take(pageSize)
                .ToList();


            PagedResult<User> pagedResult = new PagedResult<User>
            {
                Data = usersPaged,
                TotalRecords = users.Count,
                PageNumber = pageNumber,
                PageSize = pageSize
            };

            return Ok(pagedResult);
        }
    }
}

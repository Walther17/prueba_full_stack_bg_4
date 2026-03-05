using Microsoft.AspNetCore.Mvc;
using WEBAPP_WALTHER_OLIVO_4.Models;

namespace WEBAPP_WALTHER_OLIVO_4.Controllers
{
    public class FrankFurterController : Controller
    {

        public readonly HttpClient _httpClient;
        public readonly string _urlApi;
        public static List<FrankFurterConvert> _converts = new List<FrankFurterConvert>();

        public FrankFurterController(HttpClient httpClient, IConfiguration configuration)
        {
            _httpClient = httpClient;
            _urlApi = configuration["MyAppSettings:ApiUrlFrankFurterConvert"];
        }

        public IActionResult Index()
        {
            return View();
        }

        [HttpGet("api/frankfurter")]
        public async Task<ActionResult<List<FrankFurterConvert>>> Get()
        {
            return Ok(_converts);
        }

        [HttpGet("api/frankfurter/convert")]
        public async Task<ActionResult<FrankFurterConvert>> Convert(decimal amount, string from, string to)
        {
            if (string.IsNullOrWhiteSpace(_urlApi))
            {
                throw new ArgumentException("La URL base no puede ser nula o vacía", nameof(_urlApi));
            }

            string url = $"{_urlApi}?amount={amount}&from={from}&to={to}";
            HttpResponseMessage response = await _httpClient.GetAsync(url);

            if (!response.IsSuccessStatusCode)
                return StatusCode((int)response.StatusCode);

            FrankFurterConvert convert = await response.Content.ReadFromJsonAsync<FrankFurterConvert>();
            convert.Id = _converts.Count + 1;
            _converts.Add(convert);
            return Ok(convert);
        }

    }
}

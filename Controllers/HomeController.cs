using Microsoft.AspNetCore.Mvc;

namespace KreativeWeb.Controllers;

public class HomeController : Controller
{
    public IActionResult Index()
    {
        return View();
    }

    // Serves the Overseas page at: /Home/OverseasStudy (default route)
    public IActionResult OverseasStudy()
    {
        // View file name: Views/Home/overseas-study.cshtml
        return View("overseas-study");
    }
}

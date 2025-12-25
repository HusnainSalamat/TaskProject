using Microsoft.AspNetCore.Mvc;
using TaskProject.Context;
using TaskProject.DTOs;
using TaskProject.Models;

namespace TaskProject.Controllers
{
    public class ProductsController : Controller
    {
        private readonly TaskDbContext _context;

        public ProductsController(TaskDbContext context)
        {
            _context = context;
        }

        public IActionResult Index() => View();

        [HttpGet]
        public IActionResult GetAll(string search)
        {
            var data = _context.Products
                .Where(x => x.IsActive &&
                    (string.IsNullOrEmpty(search) ||
                     x.Code.Contains(search) ||
                     x.Name.Contains(search)))
                .Select(x => new
                {
                    x.Id,
                    x.Code,
                    x.Name,
                    x.Price
                })
                .ToList();

            return Json(data);
        }

        [HttpPost]
        public IActionResult Create(ProductCreateDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var product = new Product
            {
                Code = dto.Code,
                Name = dto.Name,
                Price = dto.Price,
                IsActive = true
            };

            _context.Products.Add(product);
            _context.SaveChanges();

            return Ok();
        }


        [HttpGet]
        public IActionResult Edit(int id)
        {
            var product = _context.Products
                .FirstOrDefault(x => x.Id == id && x.IsActive);

            if (product == null)
                return NotFound();

            return Json(product);
        }

        [HttpPut]
        public IActionResult Update([FromBody] ProductUpdateDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var product = _context.Products.Find(dto.Id);
            if (product == null)
                return NotFound();

            product.Code = dto.Code;
            product.Name = dto.Name;
            product.Price = dto.Price;

            _context.SaveChanges();
            return Ok();
        }


        [HttpPost]
        public IActionResult Delete(int id)
        {
            var product = _context.Products.Find(id);
            if (product == null)
                return NotFound();

            product.IsActive = false;
            _context.SaveChanges();

            return Ok();
        }
    }
}

using System.ComponentModel.DataAnnotations;

namespace TaskProject.Models
{
    public class Product
    {
        public int Id { get; set; }

        [Required(ErrorMessage = "Code is required")]
        public string Code { get; set; }

        [Required(ErrorMessage = "Name is required")]
        public string Name { get; set; }

        [Range(1, 100000, ErrorMessage = "Price must be between 1 and 100000")]
        public decimal Price { get; set; }

        public bool IsActive { get; set; } = true;
    }
}

using System.ComponentModel.DataAnnotations;

namespace GastosResidenciais.Api.Entities
{
    public class Pessoa
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(200)]
        public string Nome { get; set; } = string.Empty;

        public int Idade { get; set; }

        public List<Transacao> Transacoes { get; set; } = new();
    }
}
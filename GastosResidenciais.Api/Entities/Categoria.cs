using GastosResidenciais.Api.Enums;
using System.ComponentModel.DataAnnotations;

namespace GastosResidenciais.Api.Entities
{
    public class Categoria
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(400)]
        public string Descricao { get; set; } = string.Empty;

        [Required]
        public Finalidade Finalidade { get; set; }

        public List<Transacao> Transacoes { get; set; } = new();
    }
}
using GastosResidenciais.Api.Enums;
using System.ComponentModel.DataAnnotations;

namespace GastosResidenciais.Api.Entities
{
    public class Transacao
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(400)]
        public string Descricao { get; set; } = string.Empty;

        public decimal Valor { get; set; }

        [Required]
        public TransacaoTipo Tipo { get; set; }

        public int CategoriaId { get; set; }
        public Categoria? Categoria { get; set; }

        public int PessoaId { get; set; }
        public Pessoa? Pessoa { get; set; }
    }
}
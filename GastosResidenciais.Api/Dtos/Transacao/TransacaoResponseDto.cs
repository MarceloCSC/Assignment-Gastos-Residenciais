using GastosResidenciais.Api.Enums;

namespace GastosResidenciais.Api.Dtos.Transacao
{
    public class TransacaoResponseDto
    {
        public int Id { get; set; }

        public string Descricao { get; set; } = string.Empty;

        public decimal Valor { get; set; }

        public TransacaoTipo Tipo { get; set; }

        public int CategoriaId { get; set; }

        public string CategoriaDescricao { get; set; } = string.Empty;

        public int PessoaId { get; set; }

        public string PessoaNome { get; set; } = string.Empty;
    }
}
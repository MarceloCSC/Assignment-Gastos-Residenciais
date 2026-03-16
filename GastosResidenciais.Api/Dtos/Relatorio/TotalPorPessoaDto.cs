namespace GastosResidenciais.Api.Dtos.Relatorio
{
    public class TotalPorPessoaDto
    {
        public int PessoaId { get; set; }

        public string PessoaNome { get; set; } = string.Empty;

        public decimal TotalReceitas { get; set; }

        public decimal TotalDespesas { get; set; }

        public decimal Saldo => TotalReceitas - TotalDespesas;
    }
}
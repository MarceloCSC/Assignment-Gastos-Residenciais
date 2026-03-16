namespace GastosResidenciais.Api.Dtos.Relatorio
{
    public class TotalGeralDto
    {
        public decimal TotalReceitas { get; set; }

        public decimal TotalDespesas { get; set; }

        public decimal SaldoLiquido => TotalReceitas - TotalDespesas;
    }
}
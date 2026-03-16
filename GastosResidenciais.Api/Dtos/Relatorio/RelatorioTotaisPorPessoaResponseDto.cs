namespace GastosResidenciais.Api.Dtos.Relatorio
{
    public class RelatorioTotaisPorPessoaResponseDto
    {
        public List<TotalPorPessoaDto> TotaisPorPessoa { get; set; } = new();

        public TotalGeralDto TotalGeral { get; set; } = new();
    }
}
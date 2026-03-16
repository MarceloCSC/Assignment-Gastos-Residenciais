namespace GastosResidenciais.Api.Dtos.Relatorio
{
    public class RelatorioTotaisPorCategoriaResponseDto
    {
        public List<TotalPorCategoriaDto> TotaisPorCategoria { get; set; } = new();

        public TotalGeralDto TotalGeral { get; set; } = new();
    }
}
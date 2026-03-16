using GastosResidenciais.Api.Data;
using GastosResidenciais.Api.Dtos.Relatorio;
using GastosResidenciais.Api.Entities;
using GastosResidenciais.Api.Enums;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.Api.Controllers
{
    /// <summary>
    /// Controller responsável pela geração de relatórios agregados do sistema.
    /// Disponibiliza consultas que consolidam informações de receitas e despesas
    /// com base nas transações cadastradas.
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class RelatoriosController : ControllerBase
    {
        private readonly AppDbContext _context;

        /// <summary>
        /// Injeta o contexto do banco de dados para acesso às entidades persistidas.
        /// </summary>
        /// <param name="context">Contexto da aplicação.</param>
        public RelatoriosController(AppDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// Gera um relatório com os totais de receitas, despesas e saldo por pessoa.
        /// </summary>
        /// <returns>
        /// Retorna uma lista contendo os totais por pessoa registrada, além do total geral
        /// consolidado de todas as pessoas.
        /// </returns>
        [HttpGet("totais-por-pessoa")]
        public async Task<ActionResult<RelatorioTotaisPorPessoaResponseDto>> GetTotaisPorPessoa()
        {
            // Carrega todas as pessoas e suas transações relacionadas
            List<Pessoa> pessoas = await _context.Pessoas
                .Include(p => p.Transacoes)
                .ToListAsync();

            // Calcula os totais de receitas e despesas para cada pessoa
            List<TotalPorPessoaDto> totaisPorPessoa = pessoas.Select(p => new TotalPorPessoaDto
            {
                PessoaId = p.Id,
                PessoaNome = p.Nome,
                TotalReceitas = p.Transacoes
                    .Where(t => t.Tipo == TransacaoTipo.Receita)
                    .Sum(t => t.Valor),
                TotalDespesas = p.Transacoes
                    .Where(t => t.Tipo == TransacaoTipo.Despesa)
                    .Sum(t => t.Valor)
            })
            .ToList();

            // Calcula os totais gerais de todas as pessoas
            TotalGeralDto totalGeral = new()
            {
                TotalReceitas = totaisPorPessoa.Sum(t => t.TotalReceitas),
                TotalDespesas = totaisPorPessoa.Sum(t => t.TotalDespesas)
            };

            // Monta o DTO de resposta do relatório
            RelatorioTotaisPorPessoaResponseDto response = new()
            {
                TotaisPorPessoa = totaisPorPessoa,
                TotalGeral = totalGeral
            };

            return Ok(response);
        }

        /// <summary>
        /// Gera um relatório com os totais de receitas, despesas e saldo por categoria.
        /// </summary>
        /// <returns>
        /// Retorna uma lista contendo os totais por categoria, além do total geral
        /// consolidado de todas as categorias.
        /// </returns>
        [HttpGet("totais-por-categoria")]
        public async Task<ActionResult<RelatorioTotaisPorCategoriaResponseDto>> GetTotaisPorCategoria()
        {
            // Carrega todas as categorias e suas transações relacionadas
            List<Categoria> categorias = await _context.Categorias
                .Include(c => c.Transacoes)
                .ToListAsync();

            // Calcula os totais de receitas e despesas para cada categoria
            List<TotalPorCategoriaDto> totaisPorCategoria = categorias.Select(c => new TotalPorCategoriaDto
            {
                CategoriaId = c.Id,
                CategoriaDescricao = c.Descricao,
                TotalReceitas = c.Transacoes
                    .Where(t => t.Tipo == TransacaoTipo.Receita)
                    .Sum(t => t.Valor),
                TotalDespesas = c.Transacoes
                    .Where(t => t.Tipo == TransacaoTipo.Despesa)
                    .Sum(t => t.Valor)
            }).ToList();

            // Calcula os totais gerais de todas as categorias
            TotalGeralDto totalGeral = new()
            {
                TotalReceitas = totaisPorCategoria.Sum(t => t.TotalReceitas),
                TotalDespesas = totaisPorCategoria.Sum(t => t.TotalDespesas)
            };

            // Monta o DTO de resposta do relatório
            RelatorioTotaisPorCategoriaResponseDto response = new()
            {
                TotaisPorCategoria = totaisPorCategoria,
                TotalGeral = totalGeral
            };

            return Ok(response);
        }
    }
}
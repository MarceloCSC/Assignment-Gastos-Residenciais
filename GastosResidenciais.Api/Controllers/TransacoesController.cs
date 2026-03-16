using GastosResidenciais.Api.Data;
using GastosResidenciais.Api.Dtos.Transacao;
using GastosResidenciais.Api.Entities;
using GastosResidenciais.Api.Enums;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.Api.Controllers
{
    /// <summary>
    /// Controller responsável pelo gerenciamento de transações financeiras.
    /// Disponibiliza operações de consulta e criação.
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class TransacoesController : ControllerBase
    {
        private readonly AppDbContext _context;

        /// <summary>
        /// Injeta o contexto do banco de dados para acesso às entidades persistidas.
        /// </summary>
        /// <param name="context">Contexto da aplicação.</param>
        public TransacoesController(AppDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// Lista todas as transações cadastradas.
        /// </summary>
        /// <returns>
        /// Retorna uma coleção de transações contendo também o nome da pessoa
        /// e a descrição da categoria associadas.
        /// </returns>
        [HttpGet]
        public async Task<ActionResult<IEnumerable<TransacaoResponseDto>>> GetTransacoes()
        {
            List<TransacaoResponseDto> transacoes = await _context.Transacoes
                .Include(t => t.Categoria)
                .Include(t => t.Pessoa)
                .Select(t => new TransacaoResponseDto
                {
                    Id = t.Id,
                    Descricao = t.Descricao,
                    Valor = t.Valor,
                    Tipo = t.Tipo,
                    CategoriaId = t.CategoriaId,
                    CategoriaDescricao = t.Categoria != null ? t.Categoria.Descricao : string.Empty,
                    PessoaId = t.PessoaId,
                    PessoaNome = t.Pessoa != null ? t.Pessoa.Nome : string.Empty
                })
                .ToListAsync();

            return Ok(transacoes);
        }

        /// <summary>
        /// Cria uma nova transação financeira.
        /// </summary>
        /// <param name="request">Dados necessários para criação da transação.</param>
        /// <returns>
        /// Retorna os dados da transação criada, incluindo o identificador gerado automaticamente.
        /// </returns>
        [HttpPost]
        public async Task<ActionResult<TransacaoResponseDto>> CreateTransacao(TransacaoRequestDto request)
        {
            // Verifica se a pessoa informada existe no banco de dados
            Pessoa? pessoa = await _context.Pessoas.FindAsync(request.PessoaId);

            if (pessoa == null)
            {
                return BadRequest("Pessoa informada não existe.");
            }

            // Verifica se a categoria informada existe no banco de dados
            Categoria? categoria = await _context.Categorias.FindAsync(request.CategoriaId);

            if (categoria == null)
            {
                return BadRequest("Categoria informada não existe.");
            }

            // Valida se o tipo de transação informado pertence ao enum definido
            if (!Enum.IsDefined(typeof(TransacaoTipo), request.Tipo))
            {
                return BadRequest("Tipo de transação inválido.");
            }

            // Regra de negócio: menores de 18 anos só podem registrar despesas
            if (pessoa.Idade < 18 && request.Tipo == TransacaoTipo.Receita)
            {
                return BadRequest("Menores de 18 anos só podem ter transações do tipo despesa.");
            }

            // Verifica se a finalidade da categoria é compatível com o tipo da transação
            bool compativel =
                categoria.Finalidade == Finalidade.Ambas ||
                (request.Tipo == TransacaoTipo.Despesa && categoria.Finalidade == Finalidade.Despesa) ||
                (request.Tipo == TransacaoTipo.Receita && categoria.Finalidade == Finalidade.Receita);

            if (!compativel)
            {
                return BadRequest("A finalidade da categoria não é compatível com o tipo da transação.");
            }

            // Criação da entidade de transação
            Transacao transacao = new()
            {
                Descricao = request.Descricao,
                Valor = request.Valor,
                Tipo = request.Tipo,
                CategoriaId = request.CategoriaId,
                PessoaId = request.PessoaId
            };

            _context.Transacoes.Add(transacao);

            await _context.SaveChangesAsync();

            // Monta o DTO de resposta contendo informações adicionais da pessoa e da categoria associadas
            TransacaoResponseDto response = new()
            {
                Id = transacao.Id,
                Descricao = transacao.Descricao,
                Valor = transacao.Valor,
                Tipo = transacao.Tipo,
                CategoriaId = categoria.Id,
                CategoriaDescricao = categoria.Descricao,
                PessoaId = pessoa.Id,
                PessoaNome = pessoa.Nome
            };

            return Ok(response);
        }
    }
}
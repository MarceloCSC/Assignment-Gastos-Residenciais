using GastosResidenciais.Api.Data;
using GastosResidenciais.Api.Dtos.Pessoa;
using GastosResidenciais.Api.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.Api.Controllers
{
    /// <summary>
    /// Controller responsável pelo gerenciamento de pessoas.
    /// Disponibiliza operações de consulta, criação, atualização e remoção.
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class PessoasController : ControllerBase
    {
        private readonly AppDbContext _context;

        /// <summary>
        /// Injeta o contexto do banco de dados para acesso às entidades persistidas.
        /// </summary>
        /// <param name="context">Contexto da aplicação.</param>
        public PessoasController(AppDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// Lista todas as pessoas cadastradas.
        /// </summary>
        /// <returns>
        /// Retorna uma coleção de pessoas contendo identificador, nome e idade.
        /// </returns>
        [HttpGet]
        public async Task<ActionResult<IEnumerable<PessoaResponseDto>>> GetPessoas()
        {
            List<PessoaResponseDto> pessoas = await _context.Pessoas
                .Select(p => new PessoaResponseDto
                {
                    Id = p.Id,
                    Nome = p.Nome,
                    Idade = p.Idade
                })
                .ToListAsync();

            return Ok(pessoas);
        }

        /// <summary>
        /// Cria um novo cadastro de pessoa.
        /// </summary>
        /// <param name="request">Dados necessários para criação da pessoa.</param>
        /// <returns>
        /// Retorna os dados da pessoa criada, incluindo o identificador gerado automaticamente.
        /// </returns>
        [HttpPost]
        public async Task<ActionResult<PessoaResponseDto>> CreatePessoa(PessoaRequestDto request)
        {
            Pessoa pessoa = new()
            {
                Nome = request.Nome,
                Idade = request.Idade
            };

            _context.Pessoas.Add(pessoa);

            await _context.SaveChangesAsync();

            PessoaResponseDto response = new()
            {
                Id = pessoa.Id,
                Nome = pessoa.Nome,
                Idade = pessoa.Idade
            };

            return Ok(response);
        }

        /// <summary>
        /// Atualiza os dados de uma pessoa já cadastrada.
        /// </summary>
        /// <param name="id">Identificador da pessoa que será atualizada.</param>
        /// <param name="request">Novos dados da pessoa.</param>
        /// <returns>
        /// Retorna os dados atualizados da pessoa.
        /// Caso a pessoa não seja encontrada, retorna 404.
        /// </returns>
        [HttpPut("{id}")]
        public async Task<ActionResult<PessoaResponseDto>> UpdatePessoa(int id, PessoaRequestDto request)
        {
            Pessoa? pessoa = await _context.Pessoas.FindAsync(id);

            if (pessoa == null)
            {
                return NotFound();
            }

            pessoa.Nome = request.Nome;
            pessoa.Idade = request.Idade;

            await _context.SaveChangesAsync();

            PessoaResponseDto response = new()
            {
                Id = pessoa.Id,
                Nome = pessoa.Nome,
                Idade = pessoa.Idade
            };

            return Ok(response);
        }

        /// <summary>
        /// Remove uma pessoa cadastrada.
        /// </summary>
        /// <param name="id">Identificador da pessoa que será removida.</param>
        /// <returns>
        /// Retorna 204 (No Content) em caso de sucesso.
        /// Caso a pessoa não seja encontrada, retorna 404.
        /// </returns>
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePessoa(int id)
        {
            Pessoa? pessoa = await _context.Pessoas.FindAsync(id);

            if (pessoa == null)
            {
                return NotFound();
            }

            _context.Pessoas.Remove(pessoa);

            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
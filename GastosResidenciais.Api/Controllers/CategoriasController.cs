using GastosResidenciais.Api.Data;
using GastosResidenciais.Api.Dtos.Categoria;
using GastosResidenciais.Api.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.Api.Controllers
{
    /// <summary>
    /// Controller responsável pelo gerenciamento de categorias.
    /// Disponibiliza operações de consulta e criação.
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class CategoriasController : ControllerBase
    {
        private readonly AppDbContext _context;

        /// <summary>
        /// Injeta o contexto do banco de dados para acesso às entidades persistidas.
        /// </summary>
        /// <param name="context">Contexto da aplicação.</param>
        public CategoriasController(AppDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// Lista todas as categorias cadastradas.
        /// </summary>
        /// <returns>
        /// Retorna uma coleção de categorias contendo identificador, descrição e finalidade.
        /// </returns>
        [HttpGet]
        public async Task<ActionResult<IEnumerable<CategoriaResponseDto>>> GetCategorias()
        {
            List<CategoriaResponseDto> categorias = await _context.Categorias
                .Select(c => new CategoriaResponseDto
                {
                    Id = c.Id,
                    Descricao = c.Descricao,
                    Finalidade = c.Finalidade
                })
                .ToListAsync();

            return Ok(categorias);
        }

        /// <summary>
        /// Cria uma nova categoria.
        /// </summary>
        /// <param name="request">Dados necessários para criação da categoria.</param>
        /// <returns>
        /// Retorna os dados da categoria criada, incluindo o identificador gerado automaticamente.
        /// </returns>
        [HttpPost]
        public async Task<ActionResult<CategoriaResponseDto>> CreateCategoria(CategoriaRequestDto request)
        {
            Categoria categoria = new()
            {
                Descricao = request.Descricao,
                Finalidade = request.Finalidade
            };

            _context.Categorias.Add(categoria);

            await _context.SaveChangesAsync();

            CategoriaResponseDto response = new()
            {
                Id = categoria.Id,
                Descricao = categoria.Descricao,
                Finalidade = categoria.Finalidade
            };

            return Ok(response);
        }
    }
}
using GastosResidenciais.Api.Entities;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.Api.Data
{
    /// <summary>
    /// Representa o contexto de acesso ao banco de dados da aplicação.
    /// É responsável por mapear as entidades para tabelas e configurar
    /// os relacionamentos entre elas.
    /// </summary>
    public class AppDbContext : DbContext
    {
        /// <summary>
        /// Construtor que recebe as opções de configuração do DbContext.
        /// </summary>
        /// <param name="options">Opções de configuração do DbContext.</param>
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        /// <summary>
        /// Representa a tabela de pessoas no banco de dados.
        /// </summary>
        public DbSet<Pessoa> Pessoas { get; set; }

        /// <summary>
        /// Representa a tabela de categorias no banco de dados.
        /// </summary>
        public DbSet<Categoria> Categorias { get; set; }

        /// <summary>
        /// Representa a tabela de transações financeiras no banco de dados.
        /// </summary>
        public DbSet<Transacao> Transacoes { get; set; }

        /// <summary>
        /// Método responsável por configurar relacionamentos e regras adicionais do modelo de dados.
        /// </summary>
        /// <param name="modelBuilder">Objeto utilizado para configurar o modelo.</param>
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configura o relacionamento entre Pessoa e Transacao
            // Uma pessoa pode possuir várias transações.
            // Ao excluir uma pessoa, todas as suas transações também são removidas.
            modelBuilder.Entity<Pessoa>()
                .HasMany(p => p.Transacoes)
                .WithOne(t => t.Pessoa)
                .HasForeignKey(t => t.PessoaId)
                .OnDelete(DeleteBehavior.Cascade);

            // Configura o relacionamento entre Categoria e Transacao
            // Uma categoria pode estar associada a várias transações.
            // A exclusão de uma categoria é restrita caso existam transações associadas.
            modelBuilder.Entity<Categoria>()
                .HasMany(c => c.Transacoes)
                .WithOne(t => t.Categoria)
                .HasForeignKey(t => t.CategoriaId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace peoplewithdatabase.Data.Migrations
{
    /// <inheritdoc />
    public partial class UpdatePeopleSche : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "FriendName",
                table: "people",
                newName: "FirstName");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "FirstName",
                table: "people",
                newName: "FriendName");
        }
    }
}

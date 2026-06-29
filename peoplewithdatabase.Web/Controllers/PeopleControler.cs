using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using peoplewithdatabase.Data;

namespace peoplewithdatabase.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PeopleController : ControllerBase
    {
        private readonly string _connectionstring;
        public PeopleController(IConfiguration configuration)
        {
            _connectionstring = configuration.GetConnectionString("ConStr");
        }
        [Route("getall")]
        [HttpGet]
        public List<Person> GetAll()
        {
            var repo = new PeopleReseporitory(_connectionstring);
            return repo.Getall();

        }
        [Route ("addperson")]
        [HttpPost]
        public void add(Person person)
        {
            var repo = new PeopleReseporitory(_connectionstring);
            repo.Add(person);
        }
        [Route("deleteperson")]
        [HttpPost]
        public void remove(Person p)
        {
            var repo = new PeopleReseporitory(_connectionstring);
            repo.Remove(p);
        }
        [Route("multidelete")]
        [HttpPost]
        public void multidelete(Multiidvmodel vm)

        {
            var repo = new PeopleReseporitory(_connectionstring);
            repo.MultiDelete(vm.Ids);

        }
        [Route("updateperson")]
        [HttpPost]
        public void Update(Person person)
        {
            var repo = new PeopleReseporitory(_connectionstring);
            repo.Update(person);
        }
        

    }
}
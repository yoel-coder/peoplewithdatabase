using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace peoplewithdatabase.Data
{
    public class PeopleReseporitory
    {
        private readonly string _connectionString;
        public PeopleReseporitory(string connectionString)
        {
            _connectionString = connectionString;
        }
        public List<Person> Getall()
        { 
       using var ctx = new peopleDataContext(_connectionString);
        var people = ctx.people.ToList();
            return people;
        }
        public void Add(Person person)
        {
            using var ctx = new peopleDataContext(_connectionString);
            ctx.people.Add(person);
            ctx.SaveChanges();

        }
        public void Update(Person person)
        {
            using var ctx = new peopleDataContext(_connectionString);
            ctx.people.Update(person);
            ctx.SaveChanges();

        }
        public void Remove(Person p)
        {
            using var ctx = new peopleDataContext(_connectionString);
            ctx.people.Remove(p);
            ctx.SaveChanges();
        }
        public void MultiDelete(List<int> pids)
        {
            using var ctx = new peopleDataContext(_connectionString);
            ctx.people.Where(p => pids.Contains(p.Id)).ExecuteDelete();
            ctx.SaveChanges();

        }


    }
}

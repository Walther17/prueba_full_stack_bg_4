using System.Data.SqlTypes;

namespace WEBAPP_WALTHER_OLIVO_4.Models
{
    public class User
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Username { get; set; }
        public string Email { get; set; }

    }

    public class Users
    {
        public List<User> users { get; set; }
    }

    public class PagedResult<T>
    {
        public List<T> Data { get; set; }
        public int TotalRecords { get; set; }
        public int PageNumber {  get; set; }
        public int PageSize { get; set; }
    }
}

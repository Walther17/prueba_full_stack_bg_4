namespace WEBAPP_WALTHER_OLIVO_4.Models
{
    public class FrankFurterConvert
    {
        public long Id { get; set; }
        public decimal Amount { get; set; }
        public string Base { get; set; }
        public string Date {  get; set; }
        public Dictionary<string, decimal> rates { get; set; }
    }

    public class FrankFurterHistory
    {
        public List<FrankFurterConvert> Converts { get; set; }
    }
}

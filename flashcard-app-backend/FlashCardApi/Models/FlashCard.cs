namespace FlashCardApi.Models
{
    public class FlashCard
    {
        public int? Id { get; set; }
        public string Question { get; set; }
        public string Answer { get; set; }
        public string Category { get; set; }
        public int KnownCount { get; set; } = 0;
    }
}
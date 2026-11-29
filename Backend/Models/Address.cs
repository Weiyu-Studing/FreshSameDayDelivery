namespace Backend.Models;

public class Address
{
	public int AddressId { get; set; }
	public int UserId { get; set; }
	public string ReceiverName { get; set; } = string.Empty;
	public string Phone { get; set; } = string.Empty;
	public string Province { get; set; } = string.Empty;
	public string City { get; set; } = string.Empty;
	public string DetailAddress { get; set; } = string.Empty;

	
	public User? User { get; set; }
}

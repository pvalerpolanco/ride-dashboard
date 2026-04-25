import drivers from '../data/drivers';
function DriverList() {
    return (
        <div>
            <h2>Drivers List</h2>
                
            {drivers.map((driver) => (
                <div key={driver.id}>
                    <p>
                        {driver.firstName}
{driver.lastName} - License:
{driver.license} - Rating:
{driver.rating}
                    </p>
                </div>
            ))}
        </div>
    );
}

export default DriverList;
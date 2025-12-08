import "./App.css"

function App(){
  return (
    <div>
    <h1 className="heading">I am Rida Khan </h1>
    <p className="p">I am student of AI stack</p>
    <hr />
    <br />
    <h1 className="details">Enter your details:</h1>
    <form className="form" action="submit">
      <input type="text" placeholder="Enter your name" />
      <input type="Email" placeholder="Enter your Email"/>
      <input type="password" placeholder="Enter your password" />
      <input type="Age" placeholder="Enter your age" />
      <button>Submit</button>
    </form>
    <select>
      <option className="op">option1</option>
      <option>option2</option>
    </select>
    <iframe className="you" width="560" height="315" src="https://www.youtube.com/embed/6BIFnvjpquk?si=l0kIRCbcYIhJfZrv" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

    <h1 className="li">LIST</h1>
  <ul className="items" class="list-group">
  <li class="list-group-item">Rida</li>
  <li class="list-group-item">Nameera</li>
  <li class="list-group-item">Fatima</li>
  <li class="list-group-item">Zeeshan</li>
  <li class="list-group-item">Muaz</li>
</ul>
<table>
  <caption className="table">Monthly Test Report</caption>
  <thead className="h">
    <tr>
      <th>Month</th>
      <th>subject</th>
      <th>marks</th>
    </tr>
  </thead>
  <tbody className="body">
    <tr>
      <td>December</td>
      <td>English</td>
      <td>60</td>
      </tr>
      <tr>
        <td>January</td>
        <td>English</td>
        <td>80</td>
      </tr>
      <tr>
        <td>March</td>
        <td>English</td>
        <td>85</td>
      </tr>
      <tfoot>
        <td>Total</td>
        <td>English</td>
        <td>225</td>
      </tfoot>

  </tbody>
</table>

    </div>  
  );
}
export default App;

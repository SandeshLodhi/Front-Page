import { useState } from "react";

 function Header() {
  const [pendingrequest, setpendingrequest] = useState(false);
  const [allrequest, setallrequest] = useState(false);

  return (
    <aside className="w-48 border-r p-4 bg-gray-50">
        
      <div className="flex flex-wrap ">
        <img src="https://tse2.mm.bing.net/th/id/OIP.TUMbzBFkbLEouIRomfqnrQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" alt="target" className="h-7 rounded-full"></img>
        <div className="text-xl font-semibold mb-6">HEG Ltd.</div>
        </div>

      <div className="mb-6">
        <h2
          className="font-semibold cursor-pointer"
          onClick={() => setpendingrequest(!pendingrequest)}
        >
        Peding Request
        </h2>

        {pendingrequest && (
          <ul className="ml-4 list-disc mt-2">
            <li>Vehical Loan</li>
            <li>Personal Loan</li>
            <li>Home Loan</li>
          </ul>
        )}
      </div>

      <div>
        <h2 className="font-semibold cursor-pointer"
          onClick={() => setallrequest(!allrequest)}>All Issues</h2>
         
        {allrequest && (
           <ul className=" ml-4 list-disc mt-2">
          <li>Approved</li>
          <li>Cancel</li>
          <li>Modify</li>
        </ul>
        )}
       
      </div>
    </aside>
  );
}

export default Header
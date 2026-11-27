import { useMemo, useState } from 'react';
export default function BudgetTracker() {
 const [salary,setSalary]=useState('');
 const [expenses,setExpenses]=useState([]);
 const remaining=(Number(salary)||0)-expenses.filter(e=>e.saved).reduce((sum,e)=>sum+e.amount,0);
 const money=n=>n.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});
 const add=()=>setExpenses(prev=>[...prev,{id:crypto.randomUUID(),value:'',amount:0,saved:false}]);
 const update=(id,value)=>setExpenses(prev=>prev.map(e=>e.id===id?{...e,value}:e));
 const save=id=>setExpenses(prev=>prev.map(e=>e.id===id&&Number(e.value)>0?{...e,amount:Number(e.value),saved:true}:e));
 return <main><section className="budget-section"><div className="container">
  <div className="budget-heading"><div className="eyebrow">04 / Budget Tracker</div><h1>Track your <em>budget.</em></h1><p>Enter your total amount, add your expenses, and keep track of the amount you have remaining.</p></div>
  <div className="budget-box"><label className="budget-label" htmlFor="salary">Total Amount / Salary</label><input className="budget-input" id="salary" type="number" min="0" placeholder="Enter total amount" value={salary} onChange={e=>setSalary(e.target.value)}/>
   <label className="budget-label">Expenses</label><div className="expense-list">{expenses.map(e=><div className="expense-row" key={e.id}><input type="number" min="0" placeholder="Enter expense amount" value={e.value} disabled={e.saved} onChange={event=>update(e.id,event.target.value)}/><button className="save-expense" type="button" disabled={e.saved} onClick={()=>save(e.id)}>{e.saved?'Saved':'Save'}</button></div>)}</div>
   <button className="add-expense" type="button" onClick={add}>+ Add Expense</button><div className="budget-footer"><span className="remaining-label">Remaining Amount</span><span className="remaining-amount">₱{money(remaining)}</span></div>
  </div>
 </div></section></main>;
}
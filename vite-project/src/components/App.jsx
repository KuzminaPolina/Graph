import { useState } from 'react'
import { Fragment } from "react/jsx-runtime";
import './App.css';
import { tableData } from '../mockData';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

/* 
Согласно ТЗ, данные в таблице меняются динамически. Я предположила, что данные приходят с сервера и
проставляются через переменные.
В данном случае я сделала отдельный документ с мокапами данных, в реальности данные надо будет получить
через запрос на сервер отдельной асинхронной функцией.
*/
function App() {
 /* В реальности здесь была бы функция получения данных с сервера */

 //устанавливаем состояние для данных в таблице
  let [tableRows, setTableRows] = useState(tableData);

  //
  let togglePanel = (id) => {
    setTableRows((oldRows) => {
      const newRows = oldRows.map((row)=> {
        return row.id === id 
        ? {...row, isOpen: !row.isOpen}
        : row;
      });
      return newRows;
    })
  }

  const isNotNegative = (string) => {
    return parseInt(string) >= 0;
  }

  const isNegative = (string) => {
    return parseInt(string) < 0;
  }

  const isAboveZero = (string) => {
    return parseInt(string) > 0;
  }


  const createTableRows = tableRows.map((row)=> {
    return (
      <Fragment key={row.id}>
      <div className="row accordion" onClick={()=>{togglePanel(row.id)}}>
        <div className="data">{row.parameter}</div>
        <div className="data">
          <span className="value">{row.today}</span>
        </div>
        <div className={`data ${isNegative(row.percent) ? 'red' : ''} ${isAboveZero(row.percent) ? 'green' : ''}`}>
          <span className="value">{row.yesterday}</span> 
          <span className='percent' style={{color: isNotNegative(row.percent) ? '#2c8a00' : '#d60000'}}>{row.percent}</span>
        </div>
        <div className="data">
          <span className="value">{row.thisWeekday}</span>
        </div>
      </div>
      <div className="row panel" style={{maxHeight: row.isOpen ? 'fit-content' : '0'}}>
        <div className="data-panel">
          <HighchartsReact
            highcharts={Highcharts}
            options={row.highChartOptions}
          />
        </div>
      </div>
      </Fragment>          
    )
  })

  return (
    <>
      <div className="table">
        <div className="row">
          <div className="header">Показатель</div>
          <div className="header">Текущий день</div>
          <div className="header">Вчера</div>
          <div className="header">Этот день недели</div>
        </div>
        {createTableRows}
      </div>
    </>
  )
}

export default App

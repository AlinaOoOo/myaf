import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import{Col,Row,Button} from 'antd'
import logo from './assets/logo.jpg'
import image from './assets/image.jpg'
import './App.css'


function App() {
  
  return (
    <>
      <Row style={{width:'100vw',height:'150px',backgroundColor:'aquamarine'}}>

    <Col span={2}>
    <log>
      <img src={logo} width="100px" height="100px" style={{borderRadius: '50%',display: 'flex',marginTop: '25px',marginLeft: '25px'}}/>
    </log>
    </Col>
    <Col span={1}>
    <h1>Сайт</h1>
    </Col>
    <Col span={18}></Col>
    <Col span={3}>
    <nav style={{display: 'flex',backgroundColor:'bisque' ,height: '30px',padding: '5px',borderBottomLeftRadius:'10px',alignItems: 'center', justifyContent:'space-between'}}>
      <ss><a href="#list"> Список</a></ss>
      <ss><a href="#tb"> Таблица</a></ss>
      <ss><a href="#form"> Форма</a></ss>
    </nav>
</Col>
      </Row>
      <Row style={{backgroundColor:'white'}}>
<Col span={4}></Col>
<Col span={16}>
<Row>
<Col span={24} style={{backgroundColor:'lightblue',display:'flex',alignItems:"center", flexDirection:'column'}}>

<p>Фрагмент</p>
<ul id='list'>
<li><a href="http://kubsu.ru">Кубанский государственный университет http</a></li>
<li><a href="https://kubsu.ru">Кубгу https</a></li>
<li><a href ="https://mail.google.com"><img src={image} width="100"/></a></li>
<li><a href="/vnutr">Внутренняя</a></li>
<li><a href="/">Главная</a></li>
<li><a href="#fragm">фрагмент текущей</a></li>
<li><a href="https://mail.google.com/?id=234">С id</a></li>
<li><a href="second.html">Относительная</a></li>
<li><a href="about/thrid.html">Относительная в about</a></li>
<li><a href="https://mail.google.com">Gmail</a></li>
<li><a href="https://mail.google.com" rel = "notfollow">Поисковикам</a></li>
<li><a href="https://dzen.ru" rel = "noindex">Индекс.</a></li>
<li><ol> 
  <li><a href="https://dzen.ru/"title="dzen">Dzen</a></li>
  <li><a href="https://mail.google.com"title="gmail">Gmail</a></li>
</ol></li>  
</ul>
</Col>
      </Row>
<Row id='tb' style={{backgroundColor:'hotpink',padding:'10px',justifyContent:'center'}}>
  <table border="3px" style={{color:"black"}}>
      <tr>
    <th>Колонка</th>
    <th>Колонка</th>
     <th>Колонка</th>
    <th>Колонка</th>
</tr>
<tr>
    <td colspan="2">ячейка</td>
     <td>ячейка</td>
    <td>ячейка</td>
</tr>
<tr>
    <td>ячейка</td>
    <td>ячейка</td>
     <td>ячейка</td>
    <td>ячейка</td>
</tr>
<tr>
    <td>ячейка</td>
    <td>ячейка</td>
     <td>ячейка</td>
    <td>ячейка</td>
</tr>
<tr>
    <td>ячейка</td>
    <td>ячейка</td>
     <td>ячейка</td>
    <td>ячейка</td>
</tr>
<tr>
    <td>ячейка</td>
    <td>ячейка</td>
     <td>ячейка</td>
    <td>ячейка</td>
</tr>
<tr>
    <td>ячейка</td>
    <td>ячейка</td>
     <td>ячейка</td>
    <td>ячейка</td>
</tr>
  </table>
</Row>    

  
  <Row id="form" style={{color:'black',backgroundColor:'tomato'}}>
<first>
  <label for="init">ФИО:</label>
  <input type="text" id="init" name="init" required/>


<label for="phone">Телефон:</label>
<input type="tel" id="phone" name="phone" required pattern="\+7\s\(\d{3}\)\s\d{3}-\d{2}-\d{2}"/>

            <label for="email">e-mail:</label>
            <input type="email" id="email" name="email" required pattern="/^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/"/>
        
            <label for="brithdate">Дата рождения:</label>
            <input type="date" id="birthdate" name="brithdate" required/>
   </first>    

        <fieldset>
            <legend>Пол</legend>
            <label><input type="radio" name="gender" value="male" required/> Мужской</label>
            <label><input type="radio" name="gender" value="female" required/> Женский</label>
        </fieldset>

     
            <label for="langs">Любимый язык программирования:</label>
             <yaz>
            <select id="langs" name="langs" multiple required>
                <option value="pascal">Pascal</option>
                <option value="c">C</option>
                <option value="cpp">C++</option>
                <option value="javascript">JavaScript</option>
                <option value="php">PHP</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="haskel">Haskel</option>
                <option value="clojure">Clojure</option>
                <option value="prolog">Prolog</option>
                <option value="scala">Scala</option>
            </select>
       </yaz>
            <label for="bio">Биография:</label>
            <textarea id="bio" name="bio" required></textarea>
        
            <label>
                <input type="checkbox" name="agreement" required/>
                С контрактом ознакомлен (а)
            </label>
        
            <button type="submit">Сохранить</button>

  </Row>
  </Col>
</Row>
  <footer>
<autor>(с) Телегина Алина</autor>
</footer>

    </>
  )
}

export default App

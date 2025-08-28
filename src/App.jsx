import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  PDFDownloadLink,
  Font,
} from "@react-pdf/renderer";
Font.register({
  family:'Hind Siliguri',
  src:'https://fonts.gstatic.com/s/hindsiliguri/v2/f2eEi2pbIa8eBfNwpUl0Am_MnNA9OgK8I1F23mNWOpE.ttf'
})
const titles = ["শিরোনাম", "বর্ণনা", "তথ্যসূত্র"];
const data = [
  { name: "কোম্পানির নাম", meaning: "FabTech.IT", reference: "প্রযুক্তি ও সফটওয়্যার সলিউশন কোম্পানি" },
  { name: "সেবা", meaning: "মোবাইল অ্যাপ, ওয়েবসাইট ডেভেলপমেন্ট, সফটওয়্যার সলিউশন", reference: "Flutter, Java, Laravel, React, PHP" },
  { name: "মিশন", meaning: "সবার জন্য মানসম্মত ও নিরাপদ সফটওয়্যার সমাধান প্রদান", reference: "গ্রাহক সন্তুষ্টি আমাদের লক্ষ্য" },
  { name: "অবস্থান", meaning: "ঢাকা, বাংলাদেশ", reference: "অনলাইন ও অফলাইন সার্ভিস" },
  { name: "যোগাযোগ", meaning: "ইমেইল: info@fabtechit.com | মোবাইল: +8801892382840", reference: "ওয়েব: https://fabtechit.com" },
];


const styles = StyleSheet.create({
  page: {
    padding: 20,
    backgroundColor: "#fff",
    fontFamily: "Hind Siliguri",
  },
  table: {
    display: "table",
    width: "100%",
    border: "1px solid black",
  },
  tableRow: {
    flexDirection: "row",
  },
  tableColHeader: {
    width: "33.33%",
    borderBottom: "1px solid black",
    backgroundColor: "#b8e98b",
    padding: 5,
    textAlign: "center",
    fontSize: 14,
    fontWeight: "bold",
  },
  tableCol: {
    width: "33.33%",
    borderBottom: "1px solid black",
    padding: 5,
    textAlign: "center",
    fontSize: 12,
  },
});

const BanglPDFDoc =()=>
  <Document>
    <Page size={"A4"} style={styles.page}>
      <View style={styles.table}>
  <View style={styles.tableRow}>
    {
      titles.map((title,index)=>
        <Text style={styles.tableColHeader}>
        {title}
        </Text>
        )
      }
      </View>
        
   
      {
        data.map((item,index)=>(
          <View style={styles.tableRow}>
            <Text style={styles.tableCol}>
              {item.name}
            </Text>
            <Text style={styles.tableCol}>
              {item.meaning}
            </Text><Text style={styles.tableCol}>
              {item.reference}
            </Text>
          </View>
        ))
      }
   </View>
    </Page> 
  </Document>
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
      <h2>ইসলামিক তথ্য</h2>
      <table border={"1"}>
        <thead>
          <tr> 
            {titles.map((title,index)=>(
                <th key={index}>{title}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {
            data.map((item,index)=>(
              <tr>
                <td> {item.name} </td>
                <td> {item.meaning} </td>
                <td> {item.reference} </td>
              </tr>
            ))
          }
        </tbody>
      </table>
      <div>
        <PDFDownloadLink document={<BanglPDFDoc/>} fileName='IslamicBangl.pdf'>
          {({loading})=>
          loading?" pdf loading.. ..":"Download Now"
          }
        </PDFDownloadLink>
      </div>
         </div>
    </>
  )
}

export default App
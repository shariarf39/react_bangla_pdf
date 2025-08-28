import { useState } from 'react'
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

// ✅ Bangla font
Font.register({
  family:'Hind Siliguri',
  src:'https://fonts.gstatic.com/s/hindsiliguri/v2/f2eEi2pbIa8eBfNwpUl0Am_MnNA9OgK8I1F23mNWOpE.ttf'
});

const titles = ["শিরোনাম", "বর্ণনা", "তথ্যসূত্র"];
const data = [
  { name: "কোম্পানির নাম", meaning: "FabTech.IT", reference: "প্রযুক্তি ও সফটওয়্যার সলিউশন কোম্পানি" },
  { name: "সেবা", meaning: "মোবাইল অ্যাপ, ওয়েবসাইট ডেভেলপমেন্ট, সফটওয়্যার সলিউশন", reference: "Flutter, Java, Laravel, React, PHP" },
  { name: "মিশন", meaning: "সবার জন্য মানসম্মত ও নিরাপদ সফটওয়্যার সমাধান প্রদান", reference: "গ্রাহক সন্তুষ্টি আমাদের লক্ষ্য" },
  { name: "অবস্থান", meaning: "ঢাকা, বাংলাদেশ", reference: "অনলাইন ও অফলাইন সার্ভিস" },
  { name: "যোগাযোগ", meaning: "ইমেইল: info@fabtechit.com | মোবাইল: +8801892382840", reference: "ওয়েব: https://fabtechit.com" },
];

// ✅ PDF Styles
const styles = StyleSheet.create({
  page: {
    padding: 30,
    backgroundColor: "#fff",
    fontFamily: "Hind Siliguri",
  },
  title: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 15,
    fontWeight: "bold",
  },
  table: {
    display: "table",
    width: "100%",
    border: "1px solid #ccc",
    borderRadius: 5,
  },
  tableRow: {
    flexDirection: "row",
  },
  tableColHeader: {
    width: "33.33%",
    borderBottom: "1px solid #ccc",
    backgroundColor: "#2563eb",
    color: "#fff",
    padding: 8,
    textAlign: "center",
    fontSize: 14,
    fontWeight: "bold",
  },
  tableCol: {
    width: "33.33%",
    borderBottom: "1px solid #eee",
    padding: 8,
    textAlign: "center",
    fontSize: 12,
  },
  footer: {
    marginTop: 20,
    textAlign: "center",
    fontSize: 10,
    color: "gray",
  }
});

// ✅ PDF Component
const BanglaPDFDoc = () =>
  <Document>
    <Page size={"A4"} style={styles.page}>
      <Text style={styles.title}>FabTech.IT তথ্য</Text>
      <View style={styles.table}>
        <View style={styles.tableRow}>
          {titles.map((title,index)=>
            <Text key={index} style={styles.tableColHeader}>
              {title}
            </Text>
          )}
        </View>
        {data.map((item,index)=>(
          <View key={index} style={styles.tableRow}>
            <Text style={styles.tableCol}>{item.name}</Text>
            <Text style={styles.tableCol}>{item.meaning}</Text>
            <Text style={styles.tableCol}>{item.reference}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.footer}>
        Design & Developed by FabTech.IT | https://fabtechit.com
      </Text>
    </Page> 
  </Document>

function App() {
  return (
    <div className="container">
      <h2 className="main-title">📄 FabTech.IT তথ্য</h2>

      {/* ✅ Responsive Table + Mobile Card */}
      <div className="table-wrapper">
        <table className="styled-table">
          <thead>
            <tr> 
              {titles.map((title,index)=>(
                <th key={index}>{title}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((item,index)=>(
              <tr key={index}>
                <td data-label="শিরোনাম">{item.name}</td>
                <td data-label="বর্ণনা">{item.meaning}</td>
                <td data-label="তথ্যসূত্র">{item.reference}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ✅ PDF Download */}
      <div style={{marginTop:"20px", textAlign:"center"}}>
        <PDFDownloadLink document={<BanglaPDFDoc/>} fileName='FabTechIT.pdf'>
          {({loading})=> 
            <button className="download-btn">
              {loading ? "PDF লোড হচ্ছে..." : "⬇ Download PDF"}
            </button>
          }
        </PDFDownloadLink>
      </div>

      {/* ✅ Footer */}
      <footer className="footer">
        Design and Developed by <b>FabTech.IT</b> | 
        <a href="https://fabtechit.com" target="_blank" rel="noreferrer">
          www.fabtechit.com
        </a>
      </footer>
    </div>
  )
}

export default App

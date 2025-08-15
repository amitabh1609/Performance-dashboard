import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Dashboard = () => {
 // Data for BCD progress
 const bcdProgressData = [
   { category: 'Completed BCDs', count: 9, color: '#10b981' },
   { category: 'In-Progress BCDs', count: 6, color: '#f59e0b' },
   { category: 'LeanBIQ Completed', count: 3, color: '#3b82f6' },
   { category: 'Incidents', count: 5, color: '#ef4444' }
 ];

 const containerStyle = {
   width: '100%',
   maxWidth: '1200px',
   margin: '0 auto',
   padding: '24px',
   backgroundColor: 'white',
   fontFamily: 'system-ui, -apple-system, sans-serif',
   minHeight: '100vh'
 };

 const headerStyle = {
   marginBottom: '32px'
 };

 const titleStyle = {
   fontSize: '2.5rem',
   fontWeight: 'bold',
   color: '#111827',
   marginBottom: '8px'
 };

 const subtitleStyle = {
   fontSize: '1.25rem',
   color: '#6b7280'
 };

 const cardStyle = {
   backgroundColor: 'white',
   border: '1px solid #e5e7eb',
   borderRadius: '12px',
   padding: '24px',
   boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
   marginBottom: '32px'
 };

 const cardTitleStyle = {
   fontSize: '1.5rem',
   fontWeight: '600',
   color: '#111827',
   marginBottom: '24px'
 };

 const tableStyle = {
   width: '100%',
   borderCollapse: 'collapse',
   marginTop: '16px'
 };

 const thStyle = {
   padding: '16px 24px',
   textAlign: 'left',
   fontSize: '0.875rem',
   fontWeight: '600',
   color: '#6b7280',
   textTransform: 'uppercase',
   letterSpacing: '0.05em',
   backgroundColor: '#f9fafb',
   borderBottom: '2px solid #e5e7eb'
 };

 const tdStyle = {
   padding: '16px 24px',
   fontSize: '1rem',
   fontWeight: '500',
   color: '#111827',
   borderBottom: '1px solid #e5e7eb'
 };

 const learningCardStyle = {
   ...cardStyle,
   background: 'linear-gradient(135deg, #faf5ff 0%, #fdf2f8 100%)',
   border: '2px solid #e879f9',
   boxShadow: '0 8px 25px -8px rgba(168, 85, 247, 0.4)'
 };

 const learningGridStyle = {
   display: 'grid',
   gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
   gap: '20px'
 };

 const learningItemStyle = {
   backgroundColor: 'white',
   borderRadius: '12px',
   padding: '24px',
   border: '2px solid #e879f9',
   textAlign: 'center',
   boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
 };

 const futureCardStyle = {
   ...cardStyle,
   background: 'linear-gradient(135deg, #fff7ed 0%, #fef2f2 100%)',
   border: '2px solid #fb923c',
   boxShadow: '0 8px 25px -8px rgba(251, 146, 60, 0.4)'
 };

 const futureContentStyle = {
   backgroundColor: 'white',
   borderRadius: '8px',
   padding: '20px',
   border: '1px solid #fb923c',
   boxShadow: '0 2px 4px -1px rgba(0, 0, 0, 0.1)',
   fontStyle: 'italic'
 };

 return (
   <div style={containerStyle}>
     <div style={headerStyle}>
       <h1 style={titleStyle}>Performance Overview</h1>
       <p style={subtitleStyle}>7-Month Performance Summary - PSLD Analytics</p>
     </div>

     {/* Charts Section */}
     <div style={cardStyle}>
       <h3 style={cardTitleStyle}>📊 BCD Progress Overview</h3>
       <ResponsiveContainer width="100%" height={350}>
         <BarChart data={bcdProgressData} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
           <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
           <XAxis 
             dataKey="category" 
             angle={-45}
             textAnchor="end"
             height={100}
             fontSize={12}
             interval={0}
           />
           <YAxis fontSize={12} />
           <Tooltip 
             contentStyle={{ 
               backgroundColor: '#f9fafb',
               border: '1px solid #e5e7eb',
               borderRadius: '8px',
               boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
             }}
           />
           <Bar dataKey="count" radius={[6, 6, 0, 0]}>
             {bcdProgressData.map((entry, index) => (
               <Cell key={`cell-${index}`} fill={entry.color} />
             ))}
           </Bar>
         </BarChart>
       </ResponsiveContainer>
     </div>

     {/* Notable Projects Section */}
     <div style={cardStyle}>
       <h3 style={cardTitleStyle}>🚀 Notable Projects I Have Worked On</h3>
       <div style={{ overflowX: 'auto' }}>
         <table style={tableStyle}>
           <thead>
             <tr>
               <th style={thStyle}>Project Name</th>
             </tr>
           </thead>
           <tbody>
             <tr>
               <td style={tdStyle}>GLAD BCD</td>
             </tr>
             <tr>
               <td style={tdStyle}>SAS → SQL Migration</td>
             </tr>
             <tr>
               <td style={tdStyle}>ILS Digital CI Cards SharePoint</td>
             </tr>
             <tr>
               <td style={tdStyle}>LeanBIQ Projects</td>
             </tr>
             <tr>
               <td style={tdStyle}>Work on Production Incidents</td>
             </tr>
           </tbody>
         </table>
       </div>
     </div>

     {/* Current Learning & Development */}
     <div style={learningCardStyle}>
       <h3 style={{...cardTitleStyle, color: '#7c3aed'}}>🎓 Current Learning & Upskilling Initiatives</h3>
       <div style={learningGridStyle}>
         <div style={learningItemStyle}>
           <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🤖</div>
           <h4 style={{ fontWeight: '700', color: '#7c3aed', marginBottom: '8px', fontSize: '1.2rem' }}>Machine Learning</h4>
           <p style={{ fontSize: '1rem', color: '#8b5cf6', margin: 0 }}>Predictive Analytics & Models</p>
         </div>
         <div style={learningItemStyle}>
           <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🧠</div>
           <h4 style={{ fontWeight: '700', color: '#7c3aed', marginBottom: '8px', fontSize: '1.2rem' }}>Artificial Intelligence</h4>
           <p style={{ fontSize: '1rem', color: '#8b5cf6', margin: 0 }}>AI-Driven Solutions</p>
         </div>
         <div style={learningItemStyle}>
           <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>📊</div>
           <h4 style={{ fontWeight: '700', color: '#7c3aed', marginBottom: '8px', fontSize: '1.2rem' }}>Data Visualization</h4>
           <p style={{ fontSize: '1rem', color: '#8b5cf6', margin: 0 }}>Advanced Data Storytelling</p>
         </div>
       </div>
     </div>

     {/* Future Outlook */}
     <div style={futureCardStyle}>
       <h3 style={{...cardTitleStyle, color: '#ea580c'}}>🔮 Future Outlook</h3>
       <div style={futureContentStyle}>
         <p style={{ fontSize: '1.1rem', color: '#374151', margin: 0, lineHeight: '1.6' }}>
           💡 <strong>"What industry or technology trends should I be paying attention to that might impact our work in the next 2–3 years?"</strong>
         </p>
       </div>
     </div>
   </div>
 );
};

export default Dashboard;

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './shared/components/Layout';
import Dashboard from './features/dashboard/pages/Dashboard';
import DeviceList from './features/devices/pages/DeviceList';
import DeviceDetail from './features/devices/pages/DeviceDetail';
import ServiceList from './features/services/pages/ServiceList';
import ServiceDetail from './features/services/pages/ServiceDetail';
import CredentialList from './features/credentials/pages/CredentialList';
import ConflictList from './features/conflicts/pages/ConflictList';

function App() {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<DeviceList />} />
                    {/* <Route path="/dashboard" element={<Dashboard />} /> */}
                    <Route path="/devices" element={<DeviceList />} />
                    <Route path="/devices/:deviceId" element={<DeviceDetail />} />
                    {/* <Route path="/services" element={<ServiceList />} />
          <Route path="/services/:serviceId" element={<ServiceDetail />} />
          <Route path="/credentials" element={<CredentialList />} />
          <Route path="/conflicts" element={<ConflictList />} /> */}
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;

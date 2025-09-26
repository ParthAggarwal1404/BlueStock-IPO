// src/pages/ManageIpo.jsx

import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineDashboard, AiOutlineAppstore } from "react-icons/ai";
import { FiLogOut } from "react-icons/fi";
import axios from "axios";
import logo from "../../assets/logo.png";

const Container = styled.div`
  display: flex;
  height: 100vh;
  margin-top: 70px;
  font-family: Arial, sans-serif;
`;

const Sidebar = styled.div`
  width: 250px;
  background-color: #111827;
  color: white;
  display: flex;
  flex-direction: column;
  padding: 20px;
`;

const Logo = styled.div`
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 40px;
  display: flex;
  align-items: center;

  img {
    width: 120px;
    margin-right: 10px;
  }
`;

const Menu = styled.div`
  flex-grow: 1;
`;

const MenuItem = styled.div`
  margin-bottom: 20px;
  display: flex;
  align-items: center;

  svg {
    margin-right: 10px;
  }

  a {
    text-decoration: none;
    color: white;
    font-size: 16px;

    &:hover {
      color: #38bdf8;
    }
  }
`;

const LogoutButton = styled.button`
  display: flex;
  align-items: center;
  background: transparent;
  border: none;
  color: white;
  font-size: 16px;
  cursor: pointer;
  margin-top: auto;

  svg {
    margin-right: 10px;
  }

  &:hover {
    color: #ef4444;
  }
`;

const Content = styled.div`
  flex-grow: 1;
  background-color: #f9fafb;
  padding: 20px;
  margin-top: 40px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h2`
  font-size: 24px;
  font-weight: bold;
`;

const AddButton = styled.button`
  background: #2563eb;
  color: white;
  border: none;
  padding: 10px 20px;
  font-size: 16px;
  border-radius: 8px;
  cursor: pointer;

  a {
    color: white;
    text-decoration: none;
  }

  &:hover {
    background: #1d4ed8;
  }
`;

const Table = styled.table`
  width: 100%;
  margin-top: 20px;
  border-collapse: collapse;
  background: white;
  border-radius: 10px;
  overflow: hidden;
`;

const Th = styled.th`
  padding: 12px;
  text-align: left;
  background: #2563eb;
  color: white;
  font-size: 14px;
`;

const Td = styled.td`
  padding: 12px;
  border-bottom: 1px solid #e5e7eb;
  font-size: 14px;
`;

const Status = styled.span`
  padding: 5px 10px;
  border-radius: 20px;
  font-weight: bold;

  &.ongoing {
    background: #38b000;
    color: white;
  }
  &.completed {
    background: #ff4d4d;
    color: white;
  }
  &.upcoming {
    background: #ffcc00;
    color: black;
  }
`;

const ActionButton = styled.button`
  margin-right: 10px;
  padding: 6px 12px;
  font-size: 13px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  color: white;

  &.view {
    background: #2563eb;
  }
  &.delete {
    background: #ef4444;
  }

  &:hover {
    opacity: 0.8;
  }
`;

const ManageIpo = () => {
  const [ipos, setIpos] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchIpos();

    const token = localStorage.getItem("userToken");
    if (token) {
      axios
        .get("http://localhost:5000/api/user/profile", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => setUser(res.data))
        .catch((err) => console.error("Error fetching user:", err));
    }
  }, []);

  const fetchIpos = () => {
    axios
      .get("http://localhost:5000/api/ipos")
      .then((res) => setIpos(res.data))
      .catch((err) => console.error("Error fetching IPOs:", err));
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this IPO?")) {
      try {
        await axios.delete(`http://localhost:5000/api/ipos/${id}`);
        fetchIpos(); // refresh IPOs after delete
      } catch (err) {
        console.error("Error deleting IPO:", err);
      }
    }
  };

  return (
    <Container>
      {/* Sidebar */}
      <Sidebar>
        <Logo>
          <img src={logo} alt="Bluestock Logo" />
          Bluestock
        </Logo>

        <Menu>
          <MenuItem>
            <AiOutlineDashboard />
            <Link to="/dashboard">Dashboard</Link>
          </MenuItem>
          <MenuItem>
            <AiOutlineAppstore />
            <Link to="/manageipo">Manage IPO</Link>
          </MenuItem>
        </Menu>

        <LogoutButton
          onClick={() => {
            localStorage.removeItem("userToken");
            window.location.href = "/";
          }}
        >
          <FiLogOut />
          Logout
        </LogoutButton>
      </Sidebar>

      {/* Main Content */}
      <Content>
        <Header>
          <Title>Manage IPO</Title>
          <AddButton>
            <Link to="/registeripo">+ Add IPO</Link>
          </AddButton>
        </Header>

        <Table>
          <thead>
            <tr>
              <Th>Company</Th>
              <Th>IPO Price</Th>
              <Th>Open Date</Th>
              <Th>Close Date</Th>
              <Th>Issue Size</Th>
              <Th>Issue Type</Th>
              <Th>Listing Date</Th>
              <Th>Status</Th>
              <Th>Actions</Th>
            </tr>
          </thead>
          <tbody>
            {ipos.map((ipo) => (
              <tr key={ipo._id}>
                <Td>{ipo.companyName}</Td>
                <Td>₹{ipo.ipoPrice}</Td>
                <Td>{ipo.openDate}</Td>
                <Td>{ipo.closeDate}</Td>
                <Td>{ipo.issueSize}</Td>
                <Td>{ipo.issueType}</Td>
                <Td>{ipo.listingDate}</Td>
                <Td>
                  <Status className={(ipo.status || "").toLowerCase()}>
                    {ipo.status || "N/A"}
                  </Status>
                </Td>
                <Td>
                  <ActionButton
                    className="view"
                    onClick={() => navigate(`/ipo/${ipo._id}`)}
                  >
                    View
                  </ActionButton>
                  <ActionButton
                    className="delete"
                    onClick={() => handleDelete(ipo._id)}
                  >
                    Delete
                  </ActionButton>
                </Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Content>
    </Container>
  );
};

export default ManageIpo;

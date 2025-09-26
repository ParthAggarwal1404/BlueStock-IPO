import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { FiSearch, FiSettings, FiHelpCircle } from "react-icons/fi";
import { AiOutlineUser, AiOutlineAppstore } from "react-icons/ai";
import { BsGraphUp, BsBuilding } from "react-icons/bs";
import axios from "axios";
import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [ipos, setIpos] = useState([]);
  const [totalIpos, setTotalIpos] = useState(0);
  const [iposInGain, setIposInGain] = useState(0);
  const [iposInLoss, setIposInLoss] = useState(0);
  const [upcomingIpos, setUpcomingIpos] = useState(0);
  const [newListedIpos, setNewListedIpos] = useState(0);
  const [ongoingIpos, setOngoingIpos] = useState(0);
  const [user, setUser] = useState({ name: "Guest" });

  useEffect(() => {
    const fetchIpos = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/ipos");
        const iposData = response.data;
        setIpos(iposData);
        setTotalIpos(iposData.length);
        setIposInGain(iposData.filter((ipo) => ipo.listingGain > 0).length);
        setIposInLoss(iposData.filter((ipo) => ipo.listingGain <= 0).length);
        setUpcomingIpos(iposData.filter((ipo) => ipo.status === "Upcoming").length);
        setNewListedIpos(iposData.filter((ipo) => ipo.status === "New Listed").length);
        setOngoingIpos(iposData.filter((ipo) => ipo.status === "Ongoing").length);
      } catch (error) {
        console.error("Error fetching IPOs:", error);
      }
    };

    fetchIpos();
  }, []);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("userToken");
        if (!token) return;

        const response = await axios.get("http://localhost:5000/api/user/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(response.data);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, []);

  return (
    <Container>
      <Sidebar>
        <Logo src={logo} alt="Bluestock Logo" />
        <Menu>
          <MenuItem className="active">
            <AiOutlineAppstore /> Dashboard
          </MenuItem>
          <MenuItem>
            <BsGraphUp />
            <Link to="/manageipo">Manage IPO</Link>
          </MenuItem>
          <MenuItem>
            <BsBuilding /> IPO Subscription
          </MenuItem>
          <MenuItem>
            <AiOutlineUser /> IPO Allotment
          </MenuItem>
        </Menu>
        <Others>
          <MenuItem>
            <FiSettings /> Settings
          </MenuItem>
          <MenuItem>
            <AiOutlineUser /> API Manager
          </MenuItem>
          <MenuItem>
            <BsBuilding /> Accounts
          </MenuItem>
          <MenuItem>
            <FiHelpCircle /> Help
          </MenuItem>
        </Others>
      </Sidebar>

      <MainContent>
        <Header>
          <SearchBar type="text" placeholder="Search" />
          <UserProfile>
            <AiOutlineUser /> Hi, {user.name}
          </UserProfile>
        </Header>

        <DashboardSection>
          <DashboardContent>
            <BubbleChart>
              <Bubble className="total">
                {totalIpos}
                <br />
                Total IPO
              </Bubble>
              <Bubble className="gain">
                {iposInGain}
                <br />
                IPO in Gain
              </Bubble>
              <Bubble className="loss">
                {iposInLoss}
                <br />
                IPO in Loss
              </Bubble>
            </BubbleChart>

            <QuickLinks>
              <h3>Quick Links</h3>
              <ul>
                {ipos.map((ipo, index) => (
                  <li key={index}>
                    {ipo.logoUrl && <img src={ipo.logoUrl} alt={ipo.companyName} />}
                    {ipo.companyName}
                  </li>
                ))}
              </ul>
            </QuickLinks>

            <MainBoardIPO>
              <h3>Main Board IPO</h3>
              <p>From 01 Jan 2024</p>
              <DonutChart>
                <Tooltip>Upcoming IPOs: {upcomingIpos}</Tooltip>
              </DonutChart>
              <IPOList>
                <IPOListItem>
                  <span>Upcoming:</span> {upcomingIpos}
                </IPOListItem>
                <IPOListItem>
                  <span>New Listed:</span> {newListedIpos}
                </IPOListItem>
                <IPOListItem>
                  <span>Ongoing:</span> {ongoingIpos}
                </IPOListItem>
              </IPOList>
            </MainBoardIPO>
          </DashboardContent>
        </DashboardSection>
      </MainContent>
    </Container>
  );
};

export default Dashboard;

//
// Styled Components
//

const Container = styled.div`
  display: flex;
  min-height: 100vh;
  margin-top:100px;
  background: #f9f9f9;
`;

const Sidebar = styled.div`
  width: 250px;
  background: #fff;
  border-right: 1px solid #ddd;
  padding: 20px;
`;

const Logo = styled.img`
  width: 100px;
  margin-bottom: 20px;
  display: block;
`;

const Menu = styled.div`
  margin-top: 20px;
`;

const MenuItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  cursor: pointer;
  font-size: 14px;
  color: #333;

  &.active {
    font-weight: bold;
    color: #6a5acd;
  }

  a {
    color: inherit;
    text-decoration: none;
  }
`;

const Others = styled.div`
  margin-top: 30px;
`;

const MainContent = styled.div`
  flex: 1;
  padding: 20px;
  background: #f4f4f4;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const SearchBar = styled.input`
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 5px;
  width: 200px;
`;

const UserProfile = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
`;

const DashboardSection = styled.div`
  margin-top: 20px;
`;

const DashboardContent = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
`;

const BubbleChart = styled.div`
  display: flex;
  gap: 20px;
`;

const Bubble = styled.div`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-weight: bold;
  background: #ddd;

  &.total {
    background: #6a5acd;
    color: white;
  }
  &.gain {
    background: #28a745;
    color: white;
  }
  &.loss {
    background: #dc3545;
    color: white;
  }
`;

const QuickLinks = styled.div`
  flex: 1;
  background: #fff;
  padding: 15px;
  border-radius: 8px;

  h3 {
    margin-bottom: 10px;
  }

  ul {
    list-style: none;
    padding: 0;

    li {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 5px 0;

      img {
        width: 20px;
        height: 20px;
      }
    }
  }
`;

const MainBoardIPO = styled.div`
  flex: 1;
  background: #fff;
  padding: 15px;
  border-radius: 8px;
`;

const DonutChart = styled.div`
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background: conic-gradient(#6a5acd 0% 40%, #28a745 40% 70%, #ccc 70% 100%);
  margin: 20px auto;
  position: relative;
`;

const Tooltip = styled.div`
  text-align: center;
  margin-top: 10px;
`;

const IPOList = styled.ul`
  list-style: none;
  padding: 0;
`;

const IPOListItem = styled.li`
  margin: 5px 0;
  span {
    font-weight: bold;
  }
`;

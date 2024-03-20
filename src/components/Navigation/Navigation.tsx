import { Box, LinkBox, LinkOverlay, GridItem } from '@chakra-ui/react';
import axios from 'axios';
import {
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import navIcon from '../../assets/bvsq_nav_icon.png';
import StyledButton from '../common/Button';

const navigationStyles = {
  height: '100%',
  padding: '2rem 0',
  display: 'flex',
  flexDirection: 'column',
  '&>.bvsq-logo': {
    width: '50px',
    margin: '0 auto 2rem auto',
  },
  '&>.nav-items-container': {
    width: '100%',
    flexGrow: '1',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    '&>.logout-container, &>.contacts-container': {
      width: 'max-content',
      margin: '2rem auto',
    },
    '.button-accordion': {
      display: 'flex',
      alignItems: 'center',
      width: '100%',
      outline: '2px solid transparent',
      outlineOffset: '2px',
      fontSize: '16px',
      paddingInlineStart: '1rem',
      paddingInlineEnd: '1rem',
      paddingTop: '0.5rem',
      paddingBottom: '0.5rem',
      borderTopWidth: '1px',
      borderColor: 'inherit',
      overflowAnchor: 'none',
    },
  },
};

const Navigation: React.FC = () => {
  const navigate = useNavigate();
  const handleLogout = (): void => {
    axios
      .post('/api/logout')
      .then((data) => {
        if (data.status === 200) {
          navigate('/login');
        }
      })
      .catch((error) => console.log(error));
  };
  return (
    <GridItem
      sx={navigationStyles}
      className="admin-vertical-menu"
      rowSpan={2}
      colSpan={1}
    >
      <img src={navIcon} className="bvsq-logo" />
      <Box className="nav-items-container">
        <Accordion allowToggle>
          <AccordionItem>
            <h2>
              <AccordionButton>
                <Box as="span" flex="1" textAlign="left">
                  Blog
                </Box>
                <AccordionIcon />
              </AccordionButton>
            </h2>
            <AccordionPanel pb={4}>
              <LinkBox className="menu-link">
                <LinkOverlay href="/blog/all">All</LinkOverlay>
              </LinkBox>
              <LinkBox className="menu-link">
                <LinkOverlay href="/blog/create">Create</LinkOverlay>
              </LinkBox>
              <LinkBox className="menu-link">
                <LinkOverlay href="/blog/categories">Categories</LinkOverlay>
              </LinkBox>
            </AccordionPanel>
          </AccordionItem>
          <AccordionItem>
            <h2>
              <AccordionButton>
                <Box as="span" flex="1" textAlign="left">
                  Pricing
                </Box>
                <AccordionIcon />
              </AccordionButton>
            </h2>
            <AccordionPanel pb={4}>
              <LinkBox className="menu-link">
                <LinkOverlay href="/pricings/all">All</LinkOverlay>
              </LinkBox>
              <LinkBox className="menu-link">
                <LinkOverlay href="/pricings/create">Create</LinkOverlay>
              </LinkBox>
            </AccordionPanel>
          </AccordionItem>

          <AccordionItem>
            <h2>
              <AccordionButton>
                <Box as="span" flex="1" textAlign="left">
                  Product
                </Box>
                <AccordionIcon />
              </AccordionButton>
            </h2>
            <AccordionPanel pb={4}>
              <LinkBox className="menu-link">
                <LinkOverlay href="/product/all">All</LinkOverlay>
              </LinkBox>
              <LinkBox className="menu-link">
                <LinkOverlay href="/product/create">Create</LinkOverlay>
              </LinkBox>
              <LinkBox className="menu-link">
                <LinkOverlay href="/product/categories">Categories</LinkOverlay>
              </LinkBox>
            </AccordionPanel>
          </AccordionItem>

          <LinkBox className="menu-link button-accordion">
            <LinkOverlay href="/gallery">Gallery</LinkOverlay>
          </LinkBox>

          <AccordionItem>
            <h2>
              <AccordionButton>
                <Box as="span" flex="1" textAlign="left">
                  Member
                </Box>
                <AccordionIcon />
              </AccordionButton>
            </h2>
            <AccordionPanel pb={4}>
              <LinkBox className="menu-link">
                <LinkOverlay href="/members/all">All</LinkOverlay>
              </LinkBox>
              <LinkBox className="menu-link">
                <LinkOverlay href="/members/suspended">Suspended</LinkOverlay>
              </LinkBox>
              <LinkBox className="menu-link">
                <LinkOverlay href="/members/create">Create</LinkOverlay>
              </LinkBox>
            </AccordionPanel>
          </AccordionItem>

          <AccordionItem>
            <h2>
              <AccordionButton>
                <Box as="span" flex="1" textAlign="left">
                  Orders
                </Box>
                <AccordionIcon />
              </AccordionButton>
            </h2>
            <AccordionPanel pb={4}>
              <LinkBox className="menu-link">
                <LinkOverlay href="/order/complete">Completed</LinkOverlay>
              </LinkBox>
              <LinkBox className="menu-link">
                <LinkOverlay href="/order">Pending</LinkOverlay>
              </LinkBox>
            </AccordionPanel>
          </AccordionItem>

          <AccordionItem>
            <h2>
              <AccordionButton>
                <Box as="span" flex="1" textAlign="left">
                  Ranks
                </Box>
                <AccordionIcon />
              </AccordionButton>
            </h2>
            <AccordionPanel pb={4}>
              <LinkBox className="menu-link">
                <LinkOverlay href="/ranks/all">All</LinkOverlay>
              </LinkBox>
              <LinkBox className="menu-link">
                <LinkOverlay href="/ranks/create">Create</LinkOverlay>
              </LinkBox>
            </AccordionPanel>
          </AccordionItem>

          <AccordionItem>
            <h2>
              <AccordionButton>
                <Box as="span" flex="1" textAlign="left">
                  Reasons
                </Box>
                <AccordionIcon />
              </AccordionButton>
            </h2>
            <AccordionPanel pb={4}>
              <LinkBox className="menu-link">
                <LinkOverlay href="/reasons/all">All</LinkOverlay>
              </LinkBox>
              <LinkBox className="menu-link">
                <LinkOverlay href="/reasons/create">Create</LinkOverlay>
              </LinkBox>
            </AccordionPanel>
          </AccordionItem>
        </Accordion>
        <LinkBox className="menu-link contacts-container">
          <LinkOverlay href="/contact">Contacts</LinkOverlay>
        </LinkBox>
        <LinkBox className="menu-link logout-container">
          <StyledButton
            variant="solid"
            onClick={handleLogout}
            type="button"
            text={'logout'}
          />
        </LinkBox>
      </Box>
    </GridItem>
  );
};

export default Navigation;

import { Box, LinkBox, LinkOverlay, GridItem } from '@chakra-ui/react';
import {
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
} from '@chakra-ui/react';

const Navigation: React.FC = () => {
  return (
    <GridItem className="admin-vertical-menu" rowSpan={2} colSpan={1}>
      <img src="/static/bvsq_nav_icon.png" />
      <LinkBox className="menu-link">
        <LinkOverlay href="/admin/">Home</LinkOverlay>
      </LinkBox>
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
              <LinkOverlay href="/admin/blog">All</LinkOverlay>
            </LinkBox>
            <LinkBox className="menu-link">
              <LinkOverlay href="/admin/blog/create">Create</LinkOverlay>
            </LinkBox>
            <LinkBox className="menu-link">
              <LinkOverlay href="/admin/blog/categories">
                Categories
              </LinkOverlay>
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
              <LinkOverlay href="/admin/pricing">All</LinkOverlay>
            </LinkBox>
            <LinkBox className="menu-link">
              <LinkOverlay href="/admin/pricing/create">Create</LinkOverlay>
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
              <LinkOverlay href="/admin/product">All</LinkOverlay>
            </LinkBox>
            <LinkBox className="menu-link">
              <LinkOverlay href="/admin/product/create">Create</LinkOverlay>
            </LinkBox>
            <LinkBox className="menu-link">
              <LinkOverlay href="/admin/product/categories">
                Categories
              </LinkOverlay>
            </LinkBox>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem>
          <h2>
            <AccordionButton>
              <Box as="span" flex="1" textAlign="left">
                Gallery
              </Box>
              <AccordionIcon />
            </AccordionButton>
          </h2>
          <AccordionPanel pb={4}>
            <LinkBox className="menu-link">
              <LinkOverlay href="/admin/gallery">All</LinkOverlay>
            </LinkBox>
            <LinkBox className="menu-link">
              <LinkOverlay href="/admin/gallery/create">Create</LinkOverlay>
            </LinkBox>
          </AccordionPanel>
        </AccordionItem>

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
              <LinkOverlay href="/admin/member">All</LinkOverlay>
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
              <LinkOverlay href="/admin/order/complete">Completed</LinkOverlay>
            </LinkBox>
            <LinkBox className="menu-link">
              <LinkOverlay href="/admin/order">Pending</LinkOverlay>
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
              <LinkOverlay href="/admin/rank">All</LinkOverlay>
            </LinkBox>
            <LinkBox className="menu-link">
              <LinkOverlay href="/admin/rank/create">Create</LinkOverlay>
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
              <LinkOverlay href="/admin/reason">All</LinkOverlay>
            </LinkBox>
            <LinkBox className="menu-link">
              <LinkOverlay href="/admin/reason/create">Create</LinkOverlay>
            </LinkBox>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
      <LinkBox className="menu-link">
        <LinkOverlay href="/admin/contact">Contacts</LinkOverlay>
      </LinkBox>
    </GridItem>
  );
};

export default Navigation;

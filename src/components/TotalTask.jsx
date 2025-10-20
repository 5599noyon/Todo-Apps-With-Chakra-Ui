import { Box, Grid, GridItem, Text } from "@chakra-ui/react"
import { useContext } from "react";
import { TodoContext } from "../../context/todoContext";

const TotalTask = () => {
  const {todo} = useContext(TodoContext)
  const completeTodo = todo?.filter((t) => t.isComplete )

  return (
    <Box display={"flex"} flexDirection={"column"} alignItems={"center"} justifyContent={"center"} gap={"80px"} >

      <Box w={"450px"} borderRadius={"20px"} bg={"HighlightText"} display={"flex"} alignItems={"center"} justifyContent={"center"} gap={"100px"}  >

        <Box>
         <GridItem display={"flex"} flexDirection={"column"} gap={"10px"} justifyContent={"center"} colSpan={1}>
          <Text textStyle="2xl" className=" tasktex " >Complete</Text>
        <Box display={"flex"} alignItems={"center"} justifyContent={"center"} bg={"#edf2f4"} w={"90px"} h={"90px"} borderRadius={"full"} border={"3px solid #eef4ed"} >
          <Text textStyle="5xl" fontWeight={"bold"} > {completeTodo?.length || 0 }</Text>
        </Box>
      </GridItem>
        </Box>

        <Box>
         <GridItem className=" grid items-center justify-center " colSpan={1}>
          <Text textStyle="2xl" className=" tasktex " whiteSpace={"nowrap"} >Add Task</Text>
        <Box display={"flex"} alignItems={"center"} justifyContent={"center"} bg={"#edf2f4"} w={"90px"} h={"90px"} borderRadius={"full"} border={"3px solid #eef4ed"} >
          <Text textStyle="5xl" fontWeight={"bold"} > {todo?.length || 0 } </Text>
        </Box>
      </GridItem>
        </Box>
      </Box>

      <Box>
       <Grid templateColumns="repeat(3, 1fr)" gap="6" alignItems={"center"} >
      <GridItem colSpan={2}>
         <Text textStyle="4xl" className=" tasktext " >ADD YOUR TASK</Text>
         <Text textStyle="sm" marginTop={"20px"} fontSize={"20px"} fontWeight={"600"} >Keep It Up</Text>
      </GridItem>
      <GridItem className=" grid items-center justify-center " colSpan={1}>
        <Box display={"flex"} alignItems={"center"} justifyContent={"center"} bg={"#edf2f4"} w={"200px"} h={"200px"} borderRadius={"full"} border={"3px solid #eef4ed"} >
          <Text textStyle="5xl" fontWeight={"bold"} > {completeTodo?.length || 0 } / {todo?.length || 0 } </Text>
        </Box>
      </GridItem>
    </Grid>
    </Box>

    </Box>
  )
}

export default TotalTask;

import { Box, Grid, GridItem, Text } from "@chakra-ui/react"
import { useContext } from "react";
import { TodoContext } from "../../context/todoContext";

const TotalTask = () => {
  const { todo } = useContext(TodoContext);
  const completeTodo = todo?.filter((t) => t.isComplete);

  {/* PROGRESS BAR */ }
  const progressBar = {
    total: todo?.length || 0,
    completed: completeTodo?.length || 0,
  };
  const percent = progressBar.total ? (progressBar.completed / progressBar.total) * 100 : 0;
  const percentDisplay = percent.toFixed(1);
  // Circular SVG parameters
  const size = 180; // overall svg size (px)
  const strokeWidth = 12; // thickness of the progress stroke
  const radius = (size - strokeWidth) / 2; // circle radius
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  {/* PROGRESS BAR */ }

  return (
    <Box display={"flex"} flexDirection={"column"} alignItems={"center"} justifyContent={"center"} gap={"80px"} >

      <Box w={"450px"} borderRadius={"20px"} bg={"HighlightText"} display={"flex"} alignItems={"center"} justifyContent={"center"} gap={"100px"}  >

        <Box>
          <GridItem display={"flex"} flexDirection={"column"} gap={"10px"} justifyContent={"center"} colSpan={1}>
            <Text textStyle="2xl" className=" tasktex " >Complete</Text>
            <Box display={"flex"} alignItems={"center"} justifyContent={"center"} bg={"#edf2f4"} w={"90px"} h={"90px"} borderRadius={"full"} border={"3px solid #eef4ed"} >
              <Text textStyle="5xl" fontWeight={"bold"} > {completeTodo?.length || 0}</Text>
            </Box>
          </GridItem>
        </Box>

        <Box>
          <GridItem className=" grid items-center justify-center " colSpan={1}>
            <Text textStyle="2xl" className=" tasktex " whiteSpace={"nowrap"} >Add Task</Text>
            <Box display={"flex"} alignItems={"center"} justifyContent={"center"} bg={"#edf2f4"} w={"90px"} h={"90px"} borderRadius={"full"} border={"3px solid #eef4ed"} >
              <Text textStyle="5xl" fontWeight={"bold"} > {todo?.length || 0} </Text>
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
            {/* PROGRESS BAR */}

            <Box >
              <Box className=" backdrop-blur-sm rounded-full p-8 border border-gray-200 shadow-xl transform hover:scale-[1.02] transition-all duration-300">

                {/* Circular Progress */}
                <Box style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '24px' }}>
                  <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
                    {/* Background circle */}
                    <circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      fill="none"
                      stroke="#e3f2fd"
                      strokeWidth={strokeWidth}
                    />
                    {/* Progress circle */}
                    <circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      fill="none"
                      stroke="#ffb703"
                      strokeWidth={strokeWidth}
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                      strokeLinecap="round"
                      style={{
                        transition: 'stroke-dashoffset 0.5s ease-out'
                      }}
                    />
                    {/* Percentage text (rotate back) */}
                    <text
                      x="50%"
                      y="50%"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      style={{
                        transform: 'rotate(90deg)',
                        transformOrigin: 'center',
                        fontSize: '40px',
                        fontWeight: 'bold',
                        fill: '#000000' 
                      }}
                    >
                      {percentDisplay}%
                    </text>
                  </svg>
                </Box>

              </Box>
            </Box>

            {/* PROGRESS BAR */}
          </GridItem>
        </Grid>
      </Box>

    </Box>
  )
}

export default TotalTask;

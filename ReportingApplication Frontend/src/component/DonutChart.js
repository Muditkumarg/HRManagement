import React from "react";
import axios from "axios";
import { useEffect } from "react";
import { MenuItem, TextField } from "@mui/material";
import ReactApexChart from "react-apexcharts";
import { useState } from "react";
import Grid from "@mui/material/Grid";

export default function DChart({ setDataThroughDChart }) {
  const [empData, setEmpData] = React.useState([]);
  const [detail, setDetail] = useState({ filter: 1 });
  const handleInputChange = (e) => {
    debugger;
    const { name, value } = e.target;
    setDetail({ ...detail, [name]: value });
    // console.log(e.target);
  };
  const Software = empData.filter((item) => item.department === "Software");
  const Hardware = empData.filter((item) => item.department === "Hardware");
  const Sales = empData.filter((item) => item.department === "Sales");
  const ABC = empData.filter((item) => item.company === "ABC Technology");
  const XYZ = empData.filter((item) => item.company === "XYZ Technology");
  const JSX = empData.filter((item) => item.company === "JSX Technology");

  const handleClick = (event, chartContext, config) => {
    const pathId = document.getElementById(event.target.id);
    const dValue = pathId.attributes["selected"].value;
    if (dValue === "true") {
      let id = config.w.config.chart.id;
      const label = config.w.config.labels[config.dataPointIndex];

      axios
        .post("http://localhost:5000/api/postdonut", { label, id })
        .then((res) => {
          const { result } = res.data;
          setDataThroughDChart(result);
        });
    } else {
      axios.get("http://localhost:5000/api/donut").then((res) => {
        setDataThroughDChart(res.data);
      });
    }
  };
  const companyOption = {
    options: {
      labels: ["ABC Technology", "XYZ Technology", "JSX Technology"],
      chart: {
        id: "companyId",
        width: 380,
        type: "donut",
        events: { dataPointSelection: handleClick },
      },
      dataLabels: {},
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200,
            },
            legend: {
              show: false,
            },
          },
        },
      ],
      legend: {
        position: "right",
        offsetY: 0,
        height: 230,
      },
    },
  };
  const [chartData, setChartData] = useState({ companyOption });
  const depOption = {
    option: {
      labels: ["Software", "Hardware", "Sales"],
      chart: {
        id: "departmentId",
        width: 380,
        type: "donut",
        events: { dataPointSelection: handleClick },
      },
      dataLabels: {},
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200,
            },
            legend: {
              show: false,
            },
          },
        },
      ],
      legend: {
        position: "right",
        offsetY: 0,
        height: 230,
      },
    },
  };
  const [depChartData, setDepChartData] = useState({ depOption });
  const getDonutData = () => {
    axios.get("http://localhost:5000/api/donut").then((res) => {
      setEmpData(res.data);
    });
  };
  useEffect(() => {
    getDonutData();
  }, []);
  return (
    <>
      <Grid xs={6} md={6} item>
        <TextField
          name="filter"
          required
          className="filterStyle"
          value={detail.filter}
          onChange={handleInputChange}
          select
        >
          <MenuItem value={1}>Company</MenuItem>
          <MenuItem value={2}>Department</MenuItem>
        </TextField>
        {detail.filter === 1 ? (
          <div>
            <ReactApexChart
              className="chartStyle"
              options={chartData.companyOption.options}
              type="donut"
              width={450}
              labels={chartData.companyOption.options.labels}
              series={[ABC.length, XYZ.length, JSX.length]}
            />
          </div>
        ) : (
          <div>
            <ReactApexChart
              className="chartStyle"
              options={depChartData.depOption.option}
              type="donut"
              width={450}
              labels={depChartData.depOption.option.labels}
              series={[Software.length, Hardware.length, Sales.length]}
            />
          </div>
        )}
      </Grid>
    </>
  );
}

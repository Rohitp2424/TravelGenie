package com.trvelplannerplatform.integration.flights.dtos;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.trvelplannerplatform.entity.Itinerary;

import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class FlightApiResponse {

	private List<FlightOffer> data;

	@Data
	@JsonIgnoreProperties(ignoreUnknown = true)
	public static class FlightOffer {

		private List<Itinerary> itineraries;

		private Price price;

		private List<TravelerPricing> travelerPricings;
	}

	@Data
	@JsonIgnoreProperties(ignoreUnknown = true)
	public static class Itinerary {

		private String duration;

		private List<Segment> segments;
	}

	@Data
	@JsonIgnoreProperties(ignoreUnknown = true)
	public static class Segment {

		private Departure departure;

		private Arrival arrival;

		private String carrierCode;

		private String number;

	}


	@Data
	@JsonIgnoreProperties(ignoreUnknown = true)
	public static class Departure {

		private String iataCode;

		private String at;
	}

	@Data
	@JsonIgnoreProperties(ignoreUnknown = true)
	public static class Arrival {

		private String iataCode;

		private String at;
	}

	@Data
	@JsonIgnoreProperties(ignoreUnknown = true)
	public static class Price {

		private String currency;

		private String total;
	}

	@Data
	@JsonIgnoreProperties(ignoreUnknown = true)
	public static class TravelerPricing {

		private String travelerId;
	}


}
